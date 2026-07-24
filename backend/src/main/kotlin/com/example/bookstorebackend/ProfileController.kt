package com.example.bookstorebackend

import com.example.bookstorebackend.entity.Profile
import org.springframework.beans.factory.annotation.Autowired
import com.example.bookstorebackend.service.ProfileService
import org.springframework.web.bind.annotation.*

// CHENLULU Student ID:m25w0326/
// Provides REST APIs for Profile.

@RestController
@CrossOrigin(
    origins = ["http://localhost:3000"],
    allowCredentials = "true"
)
class ProfileController {

    @Autowired
    lateinit var service: ProfileService

    // Return one user's profile
    @GetMapping("/profile/{userId}")
    fun getProfile(
        @PathVariable userId: Int
    ): Profile {

        return service.getProfile(userId)

    }

    // Update profile
    @PutMapping("/profile")
    fun updateProfile(
        @RequestBody profile: Profile
    ) {

        service.updateProfile(profile)

    }

}