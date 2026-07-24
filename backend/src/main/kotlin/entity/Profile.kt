package com.example.bookstorebackend.entity

import jakarta.persistence.*
import java.time.LocalDate
import com.fasterxml.jackson.annotation.JsonBackReference
import com.fasterxml.jackson.annotation.JsonManagedReference

@Entity
@Table(name = "profile")
class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Int? = null

    @JsonBackReference("user-profile")
    @OneToOne
    @JoinColumn(name = "user_id")
    lateinit var user: User

    var nickname = ""

    var address = ""

    var birthday: LocalDate = LocalDate.now()
}