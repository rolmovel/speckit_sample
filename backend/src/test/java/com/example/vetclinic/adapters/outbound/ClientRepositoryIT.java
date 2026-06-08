package com.example.vetclinic.adapters.outbound;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Testcontainers
public class ClientRepositoryIT {
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:15-alpine")
            .withDatabaseName("vetclinic_test")
            .withUsername("postgres")
            .withPassword("postgres");

    @DynamicPropertySource
    static void props(DynamicPropertyRegistry r) {
        r.add("spring.datasource.url", postgres::getJdbcUrl);
        r.add("spring.datasource.username", postgres::getUsername);
        r.add("spring.datasource.password", postgres::getPassword);
    }

    @Autowired ClientJpaRepository jpa;

    @Test
    void saveAndFindClient() {
        ClientEntity e = new ClientEntity();
        e.setName("TestClient");
        e.setEmail("test@example.com");
        e.setPhone("+341234");
        e.setCreatedAt(java.time.Instant.now());

        ClientEntity saved = jpa.save(e);
        assertThat(saved.getId()).isNotNull();
        assertThat(jpa.findById(saved.getId())).isPresent();
    }
}
