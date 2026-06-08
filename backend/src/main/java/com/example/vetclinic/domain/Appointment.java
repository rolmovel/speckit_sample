package com.example.vetclinic.domain;

import java.time.Instant;

public class Appointment {
    private Long id;
    private Long animalId;
    private Long clientId;
    private Long vetId;
    private Instant startTime;
    private Instant endTime;
    private String type;
    private String status;
    private Instant createdAt;

    public Appointment() {}

    public Appointment(Long id, Long animalId, Long clientId, Long vetId, Instant startTime, Instant endTime, String type, String status, Instant createdAt) {
        this.id = id;
        this.animalId = animalId;
        this.clientId = clientId;
        this.vetId = vetId;
        this.startTime = startTime;
        this.endTime = endTime;
        this.type = type;
        this.status = status;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getAnimalId() { return animalId; }
    public void setAnimalId(Long animalId) { this.animalId = animalId; }
    public Long getClientId() { return clientId; }
    public void setClientId(Long clientId) { this.clientId = clientId; }
    public Long getVetId() { return vetId; }
    public void setVetId(Long vetId) { this.vetId = vetId; }
    public Instant getStartTime() { return startTime; }
    public void setStartTime(Instant startTime) { this.startTime = startTime; }
    public Instant getEndTime() { return endTime; }
    public void setEndTime(Instant endTime) { this.endTime = endTime; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
