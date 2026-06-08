package com.example.vetclinic.adapters.inbound;

import com.example.vetclinic.domain.Animal;
import com.example.vetclinic.ports.AnimalRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;

@RestController
@RequestMapping("/api/animals")
public class AnimalController {
    private final AnimalRepository repo;

    public AnimalController(AnimalRepository repo) { this.repo = repo; }

    @PostMapping
    public ResponseEntity<Animal> create(@RequestBody Animal input) {
        input.setCreatedAt(Instant.now());
        Animal saved = repo.save(input);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Animal> get(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}
