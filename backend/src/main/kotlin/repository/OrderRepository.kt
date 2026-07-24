package com.example.bookstorebackend.repository

import com.example.bookstorebackend.entity.Order
import org.springframework.data.jpa.repository.JpaRepository

interface OrderRepository : JpaRepository<Order, Int> {

    fun findByUserId(userId: Int): List<Order>

}