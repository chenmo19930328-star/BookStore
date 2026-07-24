package com.example.bookstorebackend.service

import com.example.bookstorebackend.entity.Profile
import com.example.bookstorebackend.entity.User
import com.example.bookstorebackend.repository.ProfileRepository
import com.example.bookstorebackend.repository.UserRepository
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Service

// CHENLULU Student ID:m25w0326/
// Implements the business logic of Profile.

@Service
class ProfileService {

    @Autowired
    lateinit var profileRepository: ProfileRepository

    @Autowired
    lateinit var userRepository: UserRepository

    // Return one user's profile
    fun getProfile(userId: Int): Profile {

        val user = userRepository.findById(userId).get()

        return profileRepository.findByUser(user).get()

    }

    // Update profile
    fun updateProfile(profile: Profile) {

        profileRepository.save(profile)

    }

}