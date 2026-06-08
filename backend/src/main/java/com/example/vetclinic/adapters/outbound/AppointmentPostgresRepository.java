package com.example.vetclinic.adapters.outbound;

import com.example.vetclinic.domain.Appointment;
import com.example.vetclinic.ports.AppointmentRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public class AppointmentPostgresRepository implements AppointmentRepository {
    private final AppointmentJpaRepository jpa;

    public AppointmentPostgresRepository(AppointmentJpaRepository jpa) {
        this.jpa = jpa;
    }

    @Override
    public Appointment save(Appointment appointment) {
        AppointmentEntity e = toEntity(appointment);
        AppointmentEntity saved = jpa.save(e);
        return toDomain(saved);
    }

    @Override
    public Optional<Appointment> findById(Long id) {
        return jpa.findById(id).map(this::toDomain);
    }

    private AppointmentEntity toEntity(Appointment a) {
        AppointmentEntity e = new AppointmentEntity();
        e.setId(a.getId());
        e.setAnimalId(a.getAnimalId());
        e.setClientId(a.getClientId());
        e.setVetId(a.getVetId());
        e.setStartTime(a.getStartTime());
        e.setEndTime(a.getEndTime());
        e.setType(a.getType());
        e.setStatus(a.getStatus());
        e.setCreatedAt(a.getCreatedAt());
        return e;
    }

    private Appointment toDomain(AppointmentEntity e) {
        return new Appointment(e.getId(), e.getAnimalId(), e.getClientId(), e.getVetId(), e.getStartTime(), e.getEndTime(), e.getType(), e.getStatus(), e.getCreatedAt());
    }
}
