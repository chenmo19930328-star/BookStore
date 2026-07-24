package com.example.bookstorebackend.repository

import com.example.bookstorebackend.entity.Profile
import com.example.bookstorebackend.entity.User
import org.springframework.data.jpa.repository.JpaRepository
import java.util.Optional

// CHENLULU Student ID:m25w0326/
// Repository for Profile table.

interface ProfileRepository :
    JpaRepository<Profile, Int> {

    fun findByUser(user: User): Optional<Profile>

}