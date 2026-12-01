package com.teestore.app.ui

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Menu
import androidx.compose.material.icons.filled.ShoppingCart
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CenterAlignedTopAppBar
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.teestore.app.ui.theme.AppBackground
import com.teestore.app.ui.theme.AppSurfaceMuted
import kotlinx.coroutines.launch

private data class ShirtVariant(
    val label: String,
    val color: Color,
    val price: Int,
    val description: String
)

// Corrigi um pequeno descompasso da referência (a miniatura "Black Plain T-shirt"
// aparecia rosa/magenta) — aqui cada nome já bate com a cor real da camisa.
private val variants = listOf(
    ShirtVariant(
        "Black Plain T-shirt",
        Color(0xFF2E2E33),
        15000,
        "Soft, oversized cotton T-shirt in a deep black shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    ),
    ShirtVariant(
        "White Plain T-shirt",
        Color(0xFFF5F5F5),
        15000,
        "Soft, oversized cotton T-shirt in a crisp white shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    ),
    ShirtVariant(
        "Brown Plain T-shirt",
        Color(0xFF6B4A32),
        15000,
        "Soft, oversized cotton T-shirt in a warm brown shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    ),
    ShirtVariant(
        "Milk Plain T-shirt",
        Color(0xFFEDE6D6),
        15000,
        "Soft, oversized cotton T-shirt in a soft milk shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    ),
    ShirtVariant(
        "Milk Plain T-shirt",
        Color(0xFFEDE6D6),
        15000,
        "Soft, oversized cotton T-shirt in a soft milk shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    ),
    ShirtVariant(
        "Milk Plain T-shirt",
        Color(0xFFEDE6D6),
        15000,
        "Soft, oversized cotton T-shirt in a soft milk shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    ),
    ShirtVariant(
        "Milk Plain T-shirt",
        Color(0xFFEDE6D6),
        15000,
        "Soft, oversized cotton T-shirt in a soft milk shade, featuring a relaxed fit and a clean, minimalist design for everyday wear."
    )
)

// Tamanhos reais usados na miniatura da lateral e na exibição central — a
// razão entre eles define o quão "pequena" a camisa deve nascer na animação.
private const val THUMBNAIL_SIZE_DP = 48f
private const val MAIN_DISPLAY_SIZE_DP = 220f

private fun formatPrice(amount: Int): String =
    "₦" + amount.toString().reversed().chunked(3).joinToString(",").reversed()

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ProductDetailScreen() {
    var selectedIndex by remember { mutableStateOf(0) }
    var selectedSize by remember { mutableStateOf("Xl") }

    // Posições reais na tela, capturadas via onGloballyPositioned — é a partir
    // delas (não de um deslocamento fixo/artificial) que a animação calcula
    // de onde a camisa deve "nascer" e para onde ela precisa crescer.
    var mainDisplayCenter by remember { mutableStateOf(Offset.Zero) }
    val thumbnailCenters = remember { mutableMapOf<Int, Offset>() }

    val offsetXAnim = remember { Animatable(0f) }
    val offsetYAnim = remember { Animatable(0f) }
    val scaleAnim = remember { Animatable(1f) }
    val scope = rememberCoroutineScope()
    val snackbarHostState = remember { SnackbarHostState() }

    // A camisa nova aparece já posicionada e do tamanho exato da miniatura
    // tocada (ou da miniatura correspondente, quando a troca vem dos botões
    // de seta), e uma mola a leva de volta pro centro em tamanho normal —
    // reproduzindo o trajeto marcado na seta da referência.
    fun selectVariant(newIndex: Int) {
        if (newIndex == selectedIndex) return
        selectedIndex = newIndex

        val target = mainDisplayCenter
        val source = thumbnailCenters[newIndex] ?: target
        val deltaX = source.x - target.x
        val deltaY = source.y - target.y
        val startScale = (THUMBNAIL_SIZE_DP / MAIN_DISPLAY_SIZE_DP).coerceIn(0.05f, 1f)

        scope.launch {
            offsetXAnim.snapTo(deltaX)
            offsetYAnim.snapTo(deltaY)
            scaleAnim.snapTo(startScale)

            val spec = spring<Float>(dampingRatio = Spring.DampingRatioMediumBouncy, stiffness = Spring.StiffnessLow)
            launch { offsetXAnim.animateTo(0f, spec) }
            launch { offsetYAnim.animateTo(0f, spec) }
            launch { scaleAnim.animateTo(1f, spec) }
        }
    }

    val variant = variants[selectedIndex]

    Scaffold(
        containerColor = AppBackground,
        snackbarHost = { SnackbarHost(snackbarHostState) },
        topBar = {
            CenterAlignedTopAppBar(
                title = { Text("T-shirt", color = Color.White) },
                navigationIcon = {
                    IconButton(onClick = {}) {
                        Icon(Icons.Default.Menu, contentDescription = "Menu", tint = Color.White)
                    }
                },
                actions = {
                    IconButton(onClick = {}) {
                        Icon(Icons.Default.ShoppingCart, contentDescription = "Carrinho", tint = Color.White)
                    }
                },
                colors = TopAppBarDefaults.centerAlignedTopAppBarColors(containerColor = AppBackground)
            )
        }
    ) { padding ->
        Row(
            modifier = Modifier
                .padding(padding)
                .fillMaxSize()
        ) {
            VariantSidebar(
                selectedIndex = selectedIndex,
                onSelect = { selectVariant(it) },
                onThumbnailPositioned = { index, center -> thumbnailCenters[index] = center },
                modifier = Modifier
                    .width(92.dp)
                    .fillMaxHeight()
            )
            Box(
                modifier = Modifier
                    .width(1.dp)
                    .fillMaxHeight()
                    .background(Color.White.copy(alpha = 0.08f))
            )
            Column(
                modifier = Modifier
                    .weight(1f)
                    .verticalScroll(rememberScrollState())
                    .padding(20.dp)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(340.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        modifier = Modifier
                            .onGloballyPositioned { coords ->
                                val pos = coords.positionInRoot()
                                mainDisplayCenter = Offset(
                                    pos.x + coords.size.width / 2f,
                                    pos.y + coords.size.height / 2f
                                )
                            }
                            .graphicsLayer(
                                translationX = offsetXAnim.value,
                                translationY = offsetYAnim.value,
                                scaleX = scaleAnim.value,
                                scaleY = scaleAnim.value
                            )
                    ) {
                        HangerIcon(modifier = Modifier.size(36.dp))
                        Spacer(Modifier.height(4.dp))
                        ShirtSilhouette(color = variant.color, modifier = Modifier.size(MAIN_DISPLAY_SIZE_DP.dp))
                    }

                    PullControlButton(
                        icon = Icons.Default.ChevronLeft,
                        onClick = { selectVariant((selectedIndex - 1 + variants.size) % variants.size) },
                        modifier = Modifier.align(Alignment.CenterStart)
                    )
                    PullControlButton(
                        icon = Icons.Default.ChevronRight,
                        onClick = { selectVariant((selectedIndex + 1) % variants.size) },
                        modifier = Modifier.align(Alignment.CenterEnd)
                    )
                }

                Spacer(Modifier.height(24.dp))
                Text("Select Size", color = Color.White, style = MaterialTheme.typography.titleMedium)
                Spacer(Modifier.height(12.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    listOf("Xl", "2xl", "3xl", "4xl").forEach { sizeLabel ->
                        SizeChip(
                            label = sizeLabel,
                            selected = sizeLabel == selectedSize,
                            onClick = { selectedSize = sizeLabel }
                        )
                    }
                }

                Spacer(Modifier.height(20.dp))
                Text(
                    variant.description,
                    color = Color.White.copy(alpha = 0.7f),
                    style = MaterialTheme.typography.bodyMedium
                )

                Spacer(Modifier.height(16.dp))
                Text(formatPrice(variant.price), color = Color.White, style = MaterialTheme.typography.headlineSmall)

                Spacer(Modifier.height(20.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp), modifier = Modifier.fillMaxWidth()) {
                    Button(
                        onClick = { scope.launch { snackbarHostState.showSnackbar("Pedido iniciado!") } },
                        colors = ButtonDefaults.buttonColors(containerColor = AppSurfaceMuted, contentColor = Color.White),
                        shape = RoundedCornerShape(50),
                        modifier = Modifier
                            .weight(1f)
                            .height(52.dp)
                    ) {
                        Text("Buy Now", fontWeight = FontWeight.SemiBold)
                    }
                    Button(
                        onClick = { scope.launch { snackbarHostState.showSnackbar("Adicionado ao carrinho!") } },
                        colors = ButtonDefaults.buttonColors(containerColor = Color.White, contentColor = Color.Black),
                        shape = RoundedCornerShape(50),
                        modifier = Modifier
                            .weight(1f)
                            .height(52.dp)
                    ) {
                        Text("Add to Cart", fontWeight = FontWeight.SemiBold)
                        Spacer(Modifier.width(6.dp))
                        Icon(Icons.Default.ShoppingCart, contentDescription = null, modifier = Modifier.size(18.dp))
                    }
                }
                Spacer(Modifier.height(12.dp))
            }
        }
    }
}

/** Lateral com a lista de variantes — LazyColumn já rola pra cima/baixo por padrão. */
@Composable
private fun VariantSidebar(
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    onThumbnailPositioned: (Int, Offset) -> Unit,
    modifier: Modifier = Modifier
) {
    LazyColumn(
        modifier = modifier,
        contentPadding = PaddingValues(vertical = 12.dp, horizontal = 8.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        itemsIndexed(variants) { index, variant ->
            val isSelected = index == selectedIndex
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(if (isSelected) Color.White.copy(alpha = 0.08f) else Color.Transparent)
                    .clickable { onSelect(index) }
                    .padding(vertical = 8.dp, horizontal = 4.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                ShirtSilhouette(
                    color = variant.color,
                    modifier = Modifier
                        .size(THUMBNAIL_SIZE_DP.dp)
                        .onGloballyPositioned { coords ->
                            val pos = coords.positionInRoot()
                            onThumbnailPositioned(
                                index,
                                Offset(pos.x + coords.size.width / 2f, pos.y + coords.size.height / 2f)
                            )
                        }
                )
                Spacer(Modifier.height(6.dp))
                Text(
                    variant.label,
                    style = MaterialTheme.typography.labelSmall,
                    color = Color.White.copy(alpha = if (isSelected) 1f else 0.75f),
                    textAlign = TextAlign.Center
                )
            }
        }
    }
}

@Composable
private fun SizeChip(label: String, selected: Boolean, onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .size(52.dp)
            .clip(CircleShape)
            .background(if (selected) Color.White else AppSurfaceMuted)
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Text(label, color = if (selected) Color.Black else Color.White, fontWeight = FontWeight.Medium)
    }
}

/** Os dois botões redondos que flanqueiam a camisa e disparam a troca de variante. */
@Composable
private fun PullControlButton(icon: ImageVector, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .padding(horizontal = 4.dp)
            .size(48.dp)
            .clip(CircleShape)
            .background(Color.White.copy(alpha = 0.14f))
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Icon(icon, contentDescription = null, tint = Color.White)
    }
}
