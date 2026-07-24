package com.example.bookstorebackend.repository

import com.example.bookstorebackend.entity.Cart
import com.example.bookstorebackend.entity.Book
import com.example.bookstorebackend.entity.User
import org.springframework.data.jpa.repository.JpaRepository
import java.util.*

// CHENLULU Student ID:m25w0326/
// Repository for Cart table.

interface CartRepository :
    JpaRepository<Cart, Int> {

    fun findByUser(user: User): List<Cart>
    fun findByUserId(userId: Int): List<Cart>

    fun findByUserAndBook(
        user: User,
        book: Book
    ): Optional<Cart>

}