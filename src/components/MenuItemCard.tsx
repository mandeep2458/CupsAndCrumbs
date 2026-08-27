import React from 'react';

import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import styles from '../themes/styles';
import { MenuItem } from '../types/MenuItem';



type Props = {
  item: MenuItem;
  isLiked: boolean;
  onToggleLike: (id: number) => void;
  onAddToCart: () => void;
};

export default function MenuItemCard({
  item,
  isLiked,
  onToggleLike,
  onAddToCart,
}: Props) {
  return (
    <View style={styles.foodCard}>
      {/* IMAGE */}
      <View style={styles.foodImageWrap}>
        <Image
          source={{
            uri: item.image,
          }}
          resizeMode="cover"
          style={styles.foodImage}
        />

        {/* BADGE */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {item.badge}
          </Text>
        </View>

        {/* LIKE BUTTON */}
        <Pressable
          onPress={() =>
            onToggleLike(item.id)
          }
          style={styles.likeButton}>
          <View style={styles.likeCircle}>
            <Text
              style={[
                styles.heart,
                isLiked &&
                  styles.heartLiked,
              ]}>
              {isLiked ? '♥' : '♡'}
            </Text>
          </View>
        </Pressable>
      </View>

      {/* INFO */}
      <View style={styles.foodInfo}>
        <View style={styles.foodTitleRow}>
          <Text
            numberOfLines={1}
            style={styles.foodName}>
            {item.name}
          </Text>

          <Text style={styles.foodPrice}>
            ${item.price}
          </Text>
        </View>

        <Text
          numberOfLines={2}
          style={styles.foodDescription}>
          {item.description}
        </Text>

        {/* ADD BUTTON */}
        <Pressable onPress={onAddToCart}>
          <View style={styles.addButton}>
            <Text style={styles.addText}>
              Add to order
            </Text>

            <Text style={styles.addPlus}>
              +
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

