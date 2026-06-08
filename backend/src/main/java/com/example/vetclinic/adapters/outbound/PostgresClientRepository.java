package com.example.vetclinic.adapters.outbound;

import com.example.vetclinic.domain.Client;
import com.example.vetclinic.ports.ClientRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public class PostgresClientRepository implements ClientRepository {
    private final ClientJpaRepository jpa;

    public PostgresClientRepository(ClientJpaRepository jpa) {
        this.jpa = jpa;
    }

    @Override
    public Client save(Client client) {
        ClientEntity entity = toEntity(client);
        ClientEntity saved = jpa.save(entity);
        return toDomain(saved);
    }

    @Override
    public Optional<Client> findById(Long id) {
        return jpa.findById(id).map(this::toDomain);
    }

    private ClientEntity toEntity(Client c) {
        ClientEntity e = new ClientEntity();
        e.setId(c.getId());
        e.setName(c.getName());
        e.setEmail(c.getEmail());
        e.setPhone(c.getPhone());
        e.setCreatedAt(c.getCreatedAt());
        return e;
    }

    private Client toDomain(ClientEntity e) {
        return new Client(e.getId(), e.getName(), e.getEmail(), e.getPhone(), e.getCreatedAt());
    }
}
