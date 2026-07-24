package com.example.bookstorebackend.service

import com.example.bookstorebackend.entity.Profile
import com.example.bookstorebackend.entity.User
import com.example.bookstorebackend.repository.ProfileRepository
import com.example.bookstorebackend.repository.UserRepository
import org.slf4j.LoggerFactory
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Service

@Service
class UserService {

    private val logger =
        LoggerFactory.getLogger(UserService::class.java)

    @Autowired
    lateinit var userRepository: UserRepository

    @Autowired
    lateinit var profileRepository: ProfileRepository

    // Register
    fun register(user: User): String {

        val existUser = userRepository.findByUsername(user.username)

        if (existUser.isPresent) {

            logger.warn("Register failed : {}", user.username)

            return "Username Already Exists"

        }

        user.role = "USER"

        val newUser = userRepository.save(user)

        val profile = Profile()

        profile.user = newUser

        profile.nickname = newUser.username

        profile.address = ""

        profileRepository.save(profile)

        logger.info("Register Success : {}", newUser.username)

        return "Register Success"

    }

    // Login
    fun login(
        username: String,
        password: String
    ): User? {

        val user = userRepository.findByUsername(username)

        if (user.isPresent) {

            if (user.get().password == password) {

                logger.info("Login Success : {}", username)

                return user.get()

            }

        }

        logger.warn("Login Failed : {}", username)

        return null

    }

    // Get Current User
    fun getUser(id: Int): User {

        return userRepository.findById(id)
            .orElseThrow {

                RuntimeException("User not found")

            }

    }

}