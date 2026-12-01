package com.placardeaura.app.data

import kotlinx.serialization.Serializable
import java.util.UUID

@Serializable
data class AuraEvent(
    val id: String = UUID.randomUUID().toString(),
    val playerId: String,
    val amount: Int,
    val reason: String,
    val timestamp: Long = System.currentTimeMillis()
)

@Serializable
data class Player(
    val id: String = UUID.randomUUID().toString(),
    val name: String,
    val emoji: String = "🙂"
)

@Serializable
data class Group(
    val id: String = UUID.randomUUID().toString(),
    val name: String,
    val players: List<Player> = emptyList(),
    val events: List<AuraEvent> = emptyList(),
    val createdAt: Long = System.currentTimeMillis()
)

@Serializable
data class AppState(
    val groups: List<Group> = emptyList()
)

data class Preset(val label: String, val amount: Int)

/**
 * Motivos prontos e emojis disponíveis. São só sugestões de partida — o usuário
 * também pode registrar um valor e motivo customizados na hora.
 */
object AuraReasons {
    val positive = listOf(
        Preset("Ajudou um estranho", 50),
        Preset("Pagou a conta", 40),
        Preset("Chegou na hora", 20),
        Preset("Fez todo mundo rir", 30),
        Preset("Ficou de boa numa treta", 35),
        Preset("Mandou bem no improviso", 45)
    )

    val negative = listOf(
        Preset("Tropeçou na frente de todo mundo", -20),
        Preset("Ficou de cara amarrada", -15),
        Preset("Cancelou em cima da hora", -40),
        Preset("Contou a mesma história de novo", -10),
        Preset("Perdeu a discussão feio", -30),
        Preset("Fez cena por besteira", -25)
    )

    val emojis = listOf("🙂", "😎", "🤪", "🥲", "👑", "🔥", "💀", "😇", "🤡", "🎉")
}
