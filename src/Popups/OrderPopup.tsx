import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

export interface OrderItem {
  id: number | string;
  name: string;
  price: number;
  quantity?: number;
}

interface OrderPopupProps {
  visible: boolean;
  items: OrderItem[];
  onClose: () => void;
  onCheckout?: () => void;
}

const OrderPopup: React.FC<OrderPopupProps> = ({
  visible,
  items,
  onClose,
  onCheckout,
}) => {
  const getQuantity = (item: OrderItem): number => {
    return item.quantity ?? 1;
  };

  const getSubtotal = (): number => {
    return items.reduce((total, item) => {
      return total + Number(item.price) * getQuantity(item);
    }, 0);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>

          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>
                Your Order
              </Text>

              <Text style={styles.subtitle}>
                {items.length}{' '}
                {items.length === 1 ? 'item' : 'items'}
              </Text>
            </View>

            <Pressable
              style={styles.closeButton}
              onPress={onClose}
            >
              <Text style={styles.closeText}>
                ×
              </Text>
            </Pressable>
          </View>

          {/* Items */}
          <ScrollView
            style={styles.itemsContainer}
            contentContainerStyle={
              items.length === 0
                ? styles.emptyContent
                : undefined
            }
            showsVerticalScrollIndicator={false}
          >
            {items.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>
                  ☕
                </Text>

                <Text style={styles.emptyTitle}>
                  Your order is empty
                </Text>

                <Text style={styles.emptyDescription}>
                  Add something delicious from our menu.
                </Text>
              </View>
            ) : (
              items.map(item => {
                const quantity = getQuantity(item);
                const itemTotal =
                  Number(item.price) * quantity;

                return (
                  <View
                    key={item.id.toString()}
                    style={styles.orderItem}
                  >
                    {/* Item details */}
                    <View style={styles.itemDetails}>
                      <Text
                        style={styles.itemName}
                        numberOfLines={2}
                      >
                        {item.name}
                      </Text>

                      <Text style={styles.itemPrice}>
                        ${Number(item.price).toFixed(2)}
                      </Text>
                    </View>

                    {/* Quantity */}
                    <View style={styles.quantityBox}>
                      <Text style={styles.quantityText}>
                        × {quantity}
                      </Text>
                    </View>

                    {/* Total */}
                    <Text style={styles.itemTotal}>
                      ${itemTotal.toFixed(2)}
                    </Text>
                  </View>
                );
              })
            )}
          </ScrollView>

          {/* Summary */}
          {items.length > 0 && (
            <View style={styles.summary}>

              <View style={styles.summaryRow}>
                <Text style={styles.subtotalLabel}>
                  Subtotal
                </Text>

                <Text style={styles.subtotalValue}>
                  ${getSubtotal().toFixed(2)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>
                  Total
                </Text>

                <Text style={styles.totalValue}>
                  ${getSubtotal().toFixed(2)}
                </Text>
              </View>

              {/* Checkout */}
              {onCheckout && (
                <Pressable
                  style={styles.checkoutButton}
                  onPress={onCheckout}
                >
                  <Text style={styles.checkoutText}>
                    Proceed to Checkout
                  </Text>
                </Pressable>
              )}
            </View>
          )}

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  modal: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '80%',
    backgroundColor: '#FFF8F0',
    borderRadius: 22,
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EADFD5',
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#4A2C1A',
  },

  subtitle: {
    marginTop: 3,
    fontSize: 13,
    color: '#927866',
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F0E4D9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  closeText: {
    fontSize: 27,
    lineHeight: 29,
    color: '#4A2C1A',
  },

  itemsContainer: {
    paddingHorizontal: 20,
  },

  emptyContent: {
    flexGrow: 1,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },

  emptyIcon: {
    fontSize: 45,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#4A2C1A',
  },

  emptyDescription: {
    marginTop: 6,
    fontSize: 14,
    color: '#927866',
    textAlign: 'center',
  },

  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EADFD5',
  },

  itemDetails: {
    flex: 1,
    paddingRight: 10,
  },

  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A2C1A',
  },

  itemPrice: {
    marginTop: 4,
    fontSize: 13,
    color: '#927866',
  },

  quantityBox: {
    minWidth: 55,
    alignItems: 'center',
  },

  quantityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B4A36',
  },

  itemTotal: {
    minWidth: 70,
    textAlign: 'right',
    fontSize: 16,
    fontWeight: '700',
    color: '#4A2C1A',
  },

  summary: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    backgroundColor: '#FFFDF9',
    borderTopWidth: 1,
    borderTopColor: '#EADFD5',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  subtotalLabel: {
    fontSize: 14,
    color: '#927866',
  },

  subtotalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B4A36',
  },

  divider: {
    height: 1,
    backgroundColor: '#EADFD5',
    marginVertical: 12,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    fontSize: 19,
    fontWeight: '800',
    color: '#4A2C1A',
  },

  totalValue: {
    fontSize: 21,
    fontWeight: '800',
    color: '#C98252',
  },

  checkoutButton: {
    marginTop: 16,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#4A2C1A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});

export default OrderPopup;