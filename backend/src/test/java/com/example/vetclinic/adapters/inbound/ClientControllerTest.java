package com.example.vetclinic.adapters.inbound;

import com.example.vetclinic.domain.Client;
import com.example.vetclinic.ports.ClientRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ClientController.class)
@AutoConfigureMockMvc(addFilters = false)
public class ClientControllerTest {
    @Autowired MockMvc mvc;
    @MockBean ClientRepository repo;
    @Autowired ObjectMapper mapper;

    @Test
    void createAndGetClient() throws Exception {
        Client in = new Client(null, "Fiona", "fiona@example.com", "+341234567", Instant.now());
        Client saved = new Client(1L, in.getName(), in.getEmail(), in.getPhone(), in.getCreatedAt());

        given(repo.save(any())).willReturn(saved);
        given(repo.findById(1L)).willReturn(java.util.Optional.of(saved));

        mvc.perform(post("/api/clients").contentType(MediaType.APPLICATION_JSON).content(mapper.writeValueAsString(in)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));

        mvc.perform(get("/api/clients/1")).andExpect(status().isOk()).andExpect(jsonPath("$.name").value("Fiona"));
    }
}
