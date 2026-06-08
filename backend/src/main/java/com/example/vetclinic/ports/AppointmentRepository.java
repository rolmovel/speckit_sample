package com.example.vetclinic.ports;

import com.example.vetclinic.domain.Appointment;
import java.util.Optional;

public interface AppointmentRepository {
    Appointment save(Appointment appointment);
    Optional<Appointment> findById(Long id);
}
