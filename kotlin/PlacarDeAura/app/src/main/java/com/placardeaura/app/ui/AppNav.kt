package com.placardeaura.app.ui

import androidx.compose.runtime.Composable
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.placardeaura.app.AuraViewModel

private const val ROUTE_GROUPS = "groups"
private const val ROUTE_SCOREBOARD = "scoreboard/{groupId}"
private const val ROUTE_HISTORY = "history/{groupId}"

private fun scoreboardRoute(groupId: String) = "scoreboard/$groupId"
private fun historyRoute(groupId: String) = "history/$groupId"

@Composable
fun AppNavHost(viewModel: AuraViewModel) {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = ROUTE_GROUPS) {
        composable(ROUTE_GROUPS) {
            GroupListScreen(
                viewModel = viewModel,
                onGroupClick = { groupId -> navController.navigate(scoreboardRoute(groupId)) }
            )
        }
        composable(
            ROUTE_SCOREBOARD,
            arguments = listOf(navArgument("groupId") { type = NavType.StringType })
        ) { backStackEntry ->
            val groupId = backStackEntry.arguments?.getString("groupId") ?: return@composable
            ScoreboardScreen(
                groupId = groupId,
                viewModel = viewModel,
                onHistoryClick = { navController.navigate(historyRoute(groupId)) },
                onBack = { navController.popBackStack() }
            )
        }
        composable(
            ROUTE_HISTORY,
            arguments = listOf(navArgument("groupId") { type = NavType.StringType })
        ) { backStackEntry ->
            val groupId = backStackEntry.arguments?.getString("groupId") ?: return@composable
            HistoryScreen(
                groupId = groupId,
                viewModel = viewModel,
                onBack = { navController.popBackStack() }
            )
        }
    }
}
