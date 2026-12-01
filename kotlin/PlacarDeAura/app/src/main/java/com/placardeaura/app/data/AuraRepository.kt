package com.placardeaura.app.data

import android.content.Context
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.serialization.json.Json
import java.io.File

/**
 * Guarda tudo em memória (via StateFlow, pra UI reagir na hora) e persiste em um
 * único arquivo JSON no armazenamento interno do app. Não precisa de servidor,
 * conta ou login — os dados nunca saem do aparelho.
 */
class AuraRepository(context: Context) {
    private val file = File(context.filesDir, "aura_state.json")
    private val json = Json { ignoreUnknownKeys = true }
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    private val _state = MutableStateFlow(loadState())
    val state: StateFlow<AppState> = _state.asStateFlow()

    private fun loadState(): AppState = try {
        if (file.exists()) json.decodeFromString(AppState.serializer(), file.readText()) else AppState()
    } catch (e: Exception) {
        AppState()
    }

    private fun persist(newState: AppState) {
        scope.launch {
            try {
                file.writeText(json.encodeToString(AppState.serializer(), newState))
            } catch (e: Exception) {
                // melhor esforço: se a escrita falhar, o estado em memória continua
                // válido nesta sessão, só não sobrevive a um fechamento do app
            }
        }
    }

    private fun update(transform: (AppState) -> AppState) {
        val newState = transform(_state.value)
        _state.value = newState
        persist(newState)
    }

    fun createGroup(name: String) = update { it.copy(groups = it.groups + Group(name = name)) }

    fun deleteGroup(groupId: String) = update { it.copy(groups = it.groups.filterNot { g -> g.id == groupId }) }

    fun addPlayer(groupId: String, name: String, emoji: String) = update { state ->
        state.copy(groups = state.groups.map { g ->
            if (g.id == groupId) g.copy(players = g.players + Player(name = name, emoji = emoji)) else g
        })
    }

    fun removePlayer(groupId: String, playerId: String) = update { state ->
        state.copy(groups = state.groups.map { g ->
            if (g.id == groupId) g.copy(
                players = g.players.filterNot { it.id == playerId },
                events = g.events.filterNot { it.playerId == playerId }
            ) else g
        })
    }

    fun registerAura(groupId: String, playerId: String, amount: Int, reason: String) = update { state ->
        state.copy(groups = state.groups.map { g ->
            if (g.id == groupId) g.copy(events = g.events + AuraEvent(playerId = playerId, amount = amount, reason = reason)) else g
        })
    }
}
