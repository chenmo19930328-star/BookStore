package com.example.bookstorebackend.repository

import com.example.bookstorebackend.entity.OrderItem
import org.springframework.data.jpa.repository.JpaRepository

interface OrderItemRepository : JpaRepository<OrderItem, Int> {

    fun findByOrderId(orderId: Int): List<OrderItem>

}