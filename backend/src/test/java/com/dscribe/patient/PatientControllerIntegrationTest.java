package com.dscribe.patient;

import com.dscribe.patient.repository.PatientRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.LocalDate;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PatientControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        patientRepository.deleteAll();
    }

    @Test
    void createSearchFilterUpdateDischargeAndDeletePatientFlow() throws Exception {
        String today = LocalDate.now().toString();

        String createRahul = """
                {
                  "name": "Rahul",
                  "age": 25,
                  "gender": "Male",
                  "ward": "General Ward",
                  "department": "Cardiology",
                  "doctor": "Dr. Kumar",
                  "admissionDate": "%s"
                }
                """.formatted(today);

        MvcResult createResult = mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createRahul))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name", is("Rahul")))
                .andExpect(jsonPath("$.status", is("Admitted")))
                .andReturn();

        JsonNode createdJson = objectMapper.readTree(createResult.getResponse().getContentAsString());
        long rahulId = createdJson.get("id").asLong();

        String createPriya = """
                {
                  "name": "Priya Nair",
                  "age": 34,
                  "gender": "Female",
                  "ward": "ICU",
                  "department": "Neurology",
                  "doctor": "Dr. Sharma",
                  "admissionDate": "%s"
                }
                """.formatted(today);

        mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPriya))
                .andExpect(status().isCreated());

        // Search by name
        mockMvc.perform(get("/api/patients").param("search", "rah"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name", is("Rahul")));

        // Filter by department & ward & doctor
        mockMvc.perform(get("/api/patients")
                        .param("department", "Neurology")
                        .param("ward", "ICU")
                        .param("doctor", "Dr. Sharma"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name", is("Priya Nair")));

        // Edit patient
        String updateRahul = """
                {
                  "name": "Rahul Verma",
                  "age": 26,
                  "gender": "Male",
                  "ward": "Private Ward",
                  "department": "Cardiology",
                  "doctor": "Dr. Patel",
                  "admissionDate": "%s",
                  "status": "Admitted"
                }
                """.formatted(today);

        mockMvc.perform(put("/api/patients/{id}", rahulId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updateRahul))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name", is("Rahul Verma")))
                .andExpect(jsonPath("$.age", is(26)))
                .andExpect(jsonPath("$.ward", is("Private Ward")));

        // Discharge patient
        mockMvc.perform(patch("/api/patients/{id}/discharge", rahulId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status", is("Discharged")));

        // Check stats
        mockMvc.perform(get("/api/patients/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total", is(2)))
                .andExpect(jsonPath("$.admitted", is(1)))
                .andExpect(jsonPath("$.discharged", is(1)));

        // Delete patient
        mockMvc.perform(delete("/api/patients/{id}", rahulId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message", is("Patient record deleted successfully")));

        mockMvc.perform(get("/api/patients/{id}", rahulId))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsInvalidPatientFieldsWithClearErrorMessages() throws Exception {
        String futureDate = LocalDate.now().plusDays(2).toString();

        String invalidPayload = """
                {
                  "name": "Rahul123",
                  "age": 150,
                  "gender": "Unknown",
                  "ward": "InvalidWard",
                  "department": "",
                  "doctor": "Dr. Nobody",
                  "admissionDate": "%s"
                }
                """.formatted(futureDate);

        mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", is("Validation Failed")))
                .andExpect(jsonPath("$.fieldErrors.name", is("Patient name must contain letters only")))
                .andExpect(jsonPath("$.fieldErrors.age", is("Age must be between 0 and 120")))
                .andExpect(jsonPath("$.fieldErrors.gender").exists())
                .andExpect(jsonPath("$.fieldErrors.ward").exists())
                .andExpect(jsonPath("$.fieldErrors.department", is("Department is required")))
                .andExpect(jsonPath("$.fieldErrors.doctor").exists())
                .andExpect(jsonPath("$.fieldErrors.admissionDate", is("Admission date cannot be a future date")));
    }

    @Test
    void rejectsNegativeAgeAndBlankName() throws Exception {
        String today = LocalDate.now().toString();

        String invalidPayload = """
                {
                  "name": "   ",
                  "age": -5,
                  "gender": "Male",
                  "ward": "General Ward",
                  "department": "Cardiology",
                  "doctor": "Dr. Kumar",
                  "admissionDate": "%s"
                }
                """.formatted(today);

        mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.name", is("Patient name is required")))
                .andExpect(jsonPath("$.fieldErrors.age", is("Age must be between 0 and 120")));
    }
}
