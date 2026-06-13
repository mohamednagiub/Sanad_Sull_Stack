import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  TextInput, ActivityIndicator, FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search, Filter, Plus,
  Package, Heart, ShoppingCart, ChevronLeft
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useShop, CATEGORIES } from './useShop';
import { styles as s } from './ShopScreen.styles';
import { theme } from '../../theme';
import { Product } from '../../types';

const C = theme.colors;

export default function ShopScreen() {
  const {
    router,
    loading,
    searchTerm,
    setSearchTerm,
    activeCategory,
    setActiveCategory,
    filteredProducts,
  } = useShop();

  const renderProduct = ({ item, index }: { item: Product; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)} style={s.productWrapper}>
      <TouchableOpacity style={s.productCard}>
        <View style={s.imageContainer}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={s.productImage} />
          ) : (
            <Package size={40} color={C.slate200} />
          )}
          {item.discount !== undefined && item.discount > 0 && (
            <View style={s.discountBadge}>
              <Text style={s.discountText}>-{item.discount}%</Text>
            </View>
          )}
          <TouchableOpacity style={s.wishlistBtn}>
            <Heart size={16} color={C.slate400} />
          </TouchableOpacity>
        </View>

        <View style={s.productInfo}>
          <Text style={s.productCat}>{item.category?.toUpperCase()}</Text>
          <Text style={s.productName} numberOfLines={2}>{item.name}</Text>

          <View style={s.priceRow}>
            <View>
              <Text style={s.priceText}>{item.price} <Text style={s.currency}>EGP</Text></Text>
              {item.discount !== undefined && item.discount > 0 && (
                <Text style={s.oldPrice}>{(item.price * (1 + item.discount / 100)).toFixed(0)}</Text>
              )}
            </View>
            <TouchableOpacity style={s.addCartBtn}>
              <Plus size={18} color={C.white} />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
          <ChevronLeft size={24} color={C.slate900} />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={s.headerTitle}>Sanad Store</Text>
          <Text style={s.headerSub}>Quality medical supplies</Text>
        </View>
        <TouchableOpacity style={s.cartBtn}>
          <ShoppingCart size={22} color={C.slate900} />
          <View style={s.cartBadge}><Text style={s.cartBadgeText}>0</Text></View>
        </TouchableOpacity>
      </View>

      {/* Search & Filter */}
      <View style={s.searchRow}>
        <View style={s.searchBar}>
          <Search size={18} color={C.slate400} />
          <TextInput
            style={s.searchInput}
            placeholder="Search equipment..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor={C.slate400}
          />
        </View>
        <TouchableOpacity style={s.filterBtn}>
          <Filter size={20} color={C.slate900} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catList}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[s.catChip, activeCategory === cat && s.catChipActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[s.catText, activeCategory === cat && s.catTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Grid */}
      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={C.primary} />
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={s.center}>
          <Package size={64} color={C.slate100} />
          <Text style={s.emptyText}>No products found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item._id}
          numColumns={2}
          contentContainerStyle={s.list}
          columnWrapperStyle={s.columnWrapper}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
