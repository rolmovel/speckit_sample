package com.example.vetclinic.ports;

import com.example.vetclinic.domain.Client;
import java.util.Optional;

public interface ClientRepository {
    Client save(Client client);
    Optional<Client> findById(Long id);
}
