package com.placardeaura.app

import android.app.Application
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import androidx.lifecycle.ViewModelProvider
import com.google.android.gms.ads.MobileAds
import com.placardeaura.app.data.AuraRepository
import com.placardeaura.app.ui.AppNavHost
import com.placardeaura.app.ui.theme.PlacarDeAuraTheme

class PlacarApp : Application() {
    lateinit var repository: AuraRepository
        private set

    override fun onCreate() {
        super.onCreate()
        repository = AuraRepository(this)
        MobileAds.initialize(this) {}
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val repository = (application as PlacarApp).repository
        val viewModel = ViewModelProvider(this, AuraViewModel.Factory(repository)).get(AuraViewModel::class.java)

        setContent {
            PlacarDeAuraTheme {
                Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
                    AppNavHost(viewModel = viewModel)
                }
            }
        }
    }
}
