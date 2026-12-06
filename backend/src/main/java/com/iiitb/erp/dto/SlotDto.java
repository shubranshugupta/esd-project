package com.iiitb.erp.dto;

import java.time.LocalTime;

public record SlotDto(String day, LocalTime time, String room, String building) {
}
