package com.example.bookstorebackend
import com.example.bookstorebackend.entity.User
import jakarta.servlet.http.HttpSession
import org.slf4j.LoggerFactory
import org.springframework.beans.factory.annotation.Autowired
import com.example.bookstorebackend.service.UserService
import org.springframework.web.bind.annotation.*

@RestController
@CrossOrigin(
    origins = ["http://localhost:3000"],
    allowCredentials = "true"
)
class UserController {

    private val logger =
        LoggerFactory.getLogger(UserController::class.java)

    @Autowired
    lateinit var service: UserService

    // Register
    @PostMapping("/register")
    fun register(
        @RequestBody user: User
    ): String {

        logger.info("Register Request : {}", user.username)

        return service.register(user)

    }

    // Login
    @PostMapping("/login")
    fun login(
        @RequestBody user: User,
        session: HttpSession
    ): String {

        logger.info("Login Request : {}", user.username)

        val loginUser = service.login(
            user.username,
            user.password
        )

        return if (loginUser != null) {

            session.setAttribute(
                "userId",
                loginUser.id
            )

            logger.info("Session Created : {}", loginUser.username)

            "Login Success"

        } else {

            logger.warn("Login Failed : {}", user.username)

            "Login Failed"

        }

    }

    // Check Session
    @GetMapping("/login")
    fun checkLogin(
        session: HttpSession
    ): String {

        val userId = session.getAttribute("userId")

        return if (userId != null) {

            "Login Success"

        } else {

            "Need Login"

        }

    }

    // Logout
    @PostMapping("/logout")
    fun logout(
        session: HttpSession
    ): String {

        session.invalidate()

        logger.info("Logout")

        return "Logout Success"

    }

    // Current User
    @GetMapping("/user")
    fun getCurrentUser(
        session: HttpSession
    ): User? {

        val userId = session.getAttribute("userId")

        if (userId == null) {

            return null

        }

        return service.getUser(userId as Int)

    }

}