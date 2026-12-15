package com.school.management.controllers;
import com.school.management.dtos.requests.AdmissionRequest;import com.school.management.dtos.responses.AdmissionResponse;import com.school.management.enums.AdmissionStatus;import com.school.management.services.AdmissionService;import jakarta.validation.Valid;import java.util.List;import java.util.Map;import org.springframework.http.HttpStatus;import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.Authentication;import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/admissions") public class AdmissionController {
 private final AdmissionService service;public AdmissionController(AdmissionService service){this.service=service;}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) @PreAuthorize("hasRole('RECEPTIONIST')") public AdmissionResponse create(@Valid @RequestBody AdmissionRequest r){return AdmissionResponse.from(service.create(r));}
 @GetMapping @PreAuthorize("hasAnyRole('RECEPTIONIST','HEADMASTER')") public List<AdmissionResponse> list(@RequestParam(required=false)AdmissionStatus status){return service.list(status).stream().map(AdmissionResponse::from).toList();}
 @GetMapping("/{id}") @PreAuthorize("hasAnyRole('RECEPTIONIST','HEADMASTER')") public AdmissionResponse get(@PathVariable long id){return AdmissionResponse.from(service.get(id));}
 @PutMapping("/{id}") @PreAuthorize("hasRole('RECEPTIONIST')") public AdmissionResponse update(@PathVariable long id,@Valid @RequestBody AdmissionRequest r){return AdmissionResponse.from(service.update(id,r));}
 @PatchMapping("/{id}/approve") @PreAuthorize("hasRole('HEADMASTER')") public AdmissionResponse approve(@PathVariable long id,Authentication a){return AdmissionResponse.from(service.review(id,AdmissionStatus.APPROVED,a.getName()));}
 @PatchMapping("/{id}/reject") @PreAuthorize("hasRole('HEADMASTER')") public AdmissionResponse reject(@PathVariable long id,Authentication a){return AdmissionResponse.from(service.review(id,AdmissionStatus.REJECTED,a.getName()));}
 @PatchMapping("/{id}/enroll") @PreAuthorize("hasRole('HEADMASTER')") public AdmissionResponse enroll(@PathVariable long id,Authentication a){return AdmissionResponse.from(service.enroll(id,a.getName()));}
 @PatchMapping("/{id}/cancel") @PreAuthorize("hasRole('RECEPTIONIST')") public AdmissionResponse cancel(@PathVariable long id){return AdmissionResponse.from(service.cancel(id));}
}
