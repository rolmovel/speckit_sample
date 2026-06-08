package com.example.vetclinic.ports;

import com.example.vetclinic.domain.Animal;
import java.util.Optional;

public interface AnimalRepository {
    Animal save(Animal animal);
    Optional<Animal> findById(Long id);
}
