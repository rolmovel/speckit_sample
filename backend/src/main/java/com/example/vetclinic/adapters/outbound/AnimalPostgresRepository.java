package com.example.vetclinic.adapters.outbound;

import com.example.vetclinic.domain.Animal;
import com.example.vetclinic.ports.AnimalRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public class AnimalPostgresRepository implements AnimalRepository {
    private final AnimalJpaRepository jpa;

    public AnimalPostgresRepository(AnimalJpaRepository jpa) {
        this.jpa = jpa;
    }

    @Override
    public Animal save(Animal animal) {
        AnimalEntity e = toEntity(animal);
        AnimalEntity saved = jpa.save(e);
        return toDomain(saved);
    }

    @Override
    public Optional<Animal> findById(Long id) {
        return jpa.findById(id).map(this::toDomain);
    }

    private AnimalEntity toEntity(Animal a) {
        AnimalEntity e = new AnimalEntity();
        e.setId(a.getId());
        e.setOwnerId(a.getOwnerId());
        e.setName(a.getName());
        e.setSpecies(a.getSpecies());
        e.setBreed(a.getBreed());
        e.setBirthDate(a.getBirthDate());
        e.setMicrochip(a.getMicrochip());
        e.setNotes(a.getNotes());
        e.setCreatedAt(a.getCreatedAt());
        return e;
    }

    private Animal toDomain(AnimalEntity e) {
        return new Animal(e.getId(), e.getOwnerId(), e.getName(), e.getSpecies(), e.getBreed(), e.getBirthDate(), e.getMicrochip(), e.getNotes(), e.getCreatedAt());
    }
}
