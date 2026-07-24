package com.example.bookstorebackend.service

import com.example.bookstorebackend.entity.Order
import com.example.bookstorebackend.entity.OrderItem
import com.example.bookstorebackend.repository.CartRepository
import com.example.bookstorebackend.repository.OrderItemRepository
import com.example.bookstorebackend.repository.OrderRepository
import com.example.bookstorebackend.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.math.BigDecimal

@Service
class OrderService(

    private val userRepository: UserRepository,
    private val cartRepository: CartRepository,
    private val orderRepository: OrderRepository,
    private val orderItemRepository: OrderItemRepository

) {

    @Transactional
    fun checkout(userId: Int): Order {

        val user = userRepository.findById(userId)
            .orElseThrow { RuntimeException("User not found") }

        val carts = cartRepository.findByUserId(userId)

        if (carts.isEmpty()) {
            throw RuntimeException("Cart is empty")
        }

        var total = BigDecimal.ZERO

        carts.forEach {
            total = total.add(it.subtotal)
        }

        val order = Order()

        order.user = user
        order.total = total

        orderRepository.save(order)

        carts.forEach { cart ->

            val item = OrderItem()

            item.order = order
            item.book = cart.book
            item.quantity = cart.quantity
            item.price = cart.book.price
            item.subtotal = cart.subtotal

            orderItemRepository.save(item)

            order.items.add(item)
        }

        cartRepository.deleteAll(carts)

        return order
    }
    fun getOrders(userId: Int): List<Order> {

        return orderRepository.findByUserId(userId)

    }
    fun deleteOrder(id: Int) {

        orderRepository.deleteById(id)

    }

}