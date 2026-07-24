package com.example.bookstorebackend

import com.example.bookstorebackend.entity.Order
import com.example.bookstorebackend.service.OrderService
import org.springframework.web.bind.annotation.*

@RestController
@CrossOrigin(
    origins = ["http://localhost:3000"],
    allowCredentials = "true"
)
@RequestMapping("/orders")
class OrderController(

    private val orderService: OrderService

) {

    @PostMapping("/checkout/{userId}")
    fun checkout(
        @PathVariable userId: Int
    ): Order {

        return orderService.checkout(userId)

    }

    @GetMapping("/{userId}")
    fun getOrders(
        @PathVariable userId: Int
    ): List<Order> {

        return orderService.getOrders(userId)

    }

    @DeleteMapping("/{id}")
    fun deleteOrder(
        @PathVariable id: Int
    ) {

        orderService.deleteOrder(id)

    }

}