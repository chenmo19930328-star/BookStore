package com.example.bookstorebackend.repository

import com.example.bookstorebackend.entity.User
import org.springframework.data.jpa.repository.JpaRepository
import java.util.*

// CHENLULU Student ID:m25w0326/
// Repository for User table.

interface UserRepository :
    JpaRepository<User, Int> {

    fun findByUsername(username: String): Optional<User>

}