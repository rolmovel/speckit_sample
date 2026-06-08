package com.example.vetclinic.adapters.outbound;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AnimalJpaRepository extends JpaRepository<AnimalEntity, Long> {
}
