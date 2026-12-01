package com.placardeaura.app.ads

import android.app.Activity
import android.content.Context
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import com.google.android.gms.ads.rewarded.RewardItem
import com.google.android.gms.ads.rewarded.RewardedAd
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback

// IDs de TESTE oficiais do Google. Funcionam de graça em qualquer conta,
// mas precisam ser trocados pelos seus IDs reais do AdMob antes de publicar.
private const val TEST_BANNER_ID = "ca-app-pub-3940256099942544/6300978111"
private const val TEST_INTERSTITIAL_ID = "ca-app-pub-3940256099942544/1033173712"
private const val TEST_REWARDED_ID = "ca-app-pub-3940256099942544/5224354917"

@Composable
fun BannerAdView(modifier: Modifier = Modifier) {
    AndroidView(
        modifier = modifier.fillMaxWidth(),
        factory = { context ->
            AdView(context).apply {
                setAdSize(AdSize.BANNER)
                adUnitId = TEST_BANNER_ID
                loadAd(AdRequest.Builder().build())
            }
        }
    )
}

/** Útil pra mostrar um intersticial em pontos de transição natural (ex.: após compartilhar). */
class InterstitialAdHelper(private val context: Context) {
    private var ad: InterstitialAd? = null

    init { loadAd() }

    private fun loadAd() {
        InterstitialAd.load(context, TEST_INTERSTITIAL_ID, AdRequest.Builder().build(), object : InterstitialAdLoadCallback() {
            override fun onAdLoaded(interstitialAd: InterstitialAd) {
                ad = interstitialAd
                interstitialAd.fullScreenContentCallback = object : FullScreenContentCallback() {
                    override fun onAdDismissedFullScreenContent() {
                        ad = null
                        loadAd()
                    }
                }
            }

            override fun onAdFailedToLoad(error: LoadAdError) {
                ad = null
            }
        })
    }

    fun showIfReady(activity: Activity) {
        val current = ad
        if (current != null) current.show(activity) else loadAd()
    }
}

/** Usado no botão "assistir anúncio pra dar bônus de aura". */
class RewardedAdHelper(private val context: Context) {
    private var ad: RewardedAd? = null

    init { loadAd() }

    private fun loadAd() {
        RewardedAd.load(context, TEST_REWARDED_ID, AdRequest.Builder().build(), object : RewardedAdLoadCallback() {
            override fun onAdLoaded(rewardedAd: RewardedAd) {
                ad = rewardedAd
            }

            override fun onAdFailedToLoad(error: LoadAdError) {
                ad = null
            }
        })
    }

    fun show(activity: Activity, onReward: (RewardItem) -> Unit) {
        val current = ad
        if (current != null) {
            current.fullScreenContentCallback = object : FullScreenContentCallback() {
                override fun onAdDismissedFullScreenContent() {
                    ad = null
                    loadAd()
                }
            }
            current.show(activity) { rewardItem -> onReward(rewardItem) }
        } else {
            loadAd()
        }
    }
}
