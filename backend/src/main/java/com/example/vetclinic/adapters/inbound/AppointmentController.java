package com.example.vetclinic.adapters.inbound;

import com.example.vetclinic.domain.Appointment;
import com.example.vetclinic.ports.AppointmentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    private final AppointmentRepository repo;

    public AppointmentController(AppointmentRepository repo) { this.repo = repo; }

    @PostMapping
    public ResponseEntity<Appointment> create(@RequestBody Appointment input) {
        input.setCreatedAt(Instant.now());
        // TODO: add overlap validation
        Appointment saved = repo.save(input);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> get(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}
