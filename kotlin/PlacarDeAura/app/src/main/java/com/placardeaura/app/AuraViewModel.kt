package com.placardeaura.app

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.placardeaura.app.data.AuraRepository
import com.placardeaura.app.data.Group
import com.placardeaura.app.data.Player
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn

class AuraViewModel(private val repository: AuraRepository) : ViewModel() {

    val groups: StateFlow<List<Group>> = repository.state
        .map { it.groups.sortedByDescending { g -> g.createdAt } }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    fun createGroup(name: String) {
        if (name.isNotBlank()) repository.createGroup(name.trim())
    }

    fun deleteGroup(groupId: String) = repository.deleteGroup(groupId)

    fun groupFlow(groupId: String): StateFlow<Group?> = repository.state
        .map { state -> state.groups.find { it.id == groupId } }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)

    fun leaderboardFor(groupId: String): StateFlow<List<Pair<Player, Int>>> = repository.state
        .map { state ->
            val group = state.groups.find { it.id == groupId }
            group?.players
                ?.map { p -> p to group.events.filter { e -> e.playerId == p.id }.sumOf { it.amount } }
                ?.sortedByDescending { it.second }
                ?: emptyList()
        }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    fun addPlayer(groupId: String, name: String, emoji: String) {
        if (name.isNotBlank()) repository.addPlayer(groupId, name.trim(), emoji)
    }

    fun removePlayer(groupId: String, playerId: String) = repository.removePlayer(groupId, playerId)

    fun registerAura(groupId: String, playerId: String, amount: Int, reason: String) =
        repository.registerAura(groupId, playerId, amount, reason.ifBlank { "Sem motivo declarado" })

    class Factory(private val repository: AuraRepository) : ViewModelProvider.Factory {
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            @Suppress("UNCHECKED_CAST")
            return AuraViewModel(repository) as T
        }
    }
}
