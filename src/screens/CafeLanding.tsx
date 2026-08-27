import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Icon from 'react-native-vector-icons/FontAwesome5'
import {
  Alert,
  Animated,
  FlatList,
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FilterCategory, MenuItem } from '../types/MenuItem';
import { CATEGORIES, MENU } from '../types/Data';
import styles from '../themes/styles';
import { PressScale } from '../components/PressScale';
import { COLORS } from '../themes/colors';
import { FadeIn } from '../components/FadeIn';
import MenuItemCard from '../components/MenuItemCard';
import OrderPopup, { OrderItem } from '../Popups/OrderPopup';
export function CafeLanding() {
  const insets = useSafeAreaInsets();

  const {
    width,
    height,
  } = useWindowDimensions();

  /* =======================================================
     RESPONSIVE
  ======================================================= */

  const isSmallPhone =
    width < 360;

  const isPhone =
    width >= 360 && width < 600;

  const isTablet =
    width >= 600;

  const horizontalPadding =
    isTablet
      ? 40
      : isSmallPhone
      ? 16
      : 22;

  const maxContentWidth =
    isTablet
      ? 1100
      : width;

  const heroHeight =
    isTablet
      ? Math.min(height * 0.65, 650)
      : isSmallPhone
      ? 465
      : Math.min(height * 0.68, 580);

  const heroTitleSize =
    isSmallPhone
      ? 42
      : isTablet
      ? 68
      : 56;

  const sectionTitleSize =
    isSmallPhone
      ? 30
      : isTablet
      ? 44
      : 37;

  /* =======================================================
     STATE
  ======================================================= */

  const [
    activeCategory,
    setActiveCategory,
  ] = useState<FilterCategory>('Popular');

  const [
    likedItems,
    setLikedItems,
  ] = useState<number[]>([]);

  const [
    cart,
    setCart,
  ] = useState(0);

  const [
    showTopButton,
    setShowTopButton,
  ] = useState(false);
    const [showOrderPopup, setShowOrderPopup] = useState<boolean>(false);
  /* =======================================================
     SCROLLVIEW REF
     
     IMPORTANT:
     DO NOT USE:
     useRef<React.ComponentRef<typeof ScrollView>>
     
     Use ScrollView directly.
  ======================================================= */

  const scrollViewRef =
  useRef<React.ComponentRef<typeof ScrollView>>(null);

  const topButtonRef =
    useRef(false);

  /* =======================================================
     HERO ANIMATION
  ======================================================= */

  const heroScale =
    useRef(
      new Animated.Value(1),
    ).current;

  const heroTranslateY =
    useRef(
      new Animated.Value(0),
    ).current;

  /* =======================================================
     FILTERED MENU
  ======================================================= */
  const [cartItems,setCartItems]=useState<Array<OrderItem>>([]);
  const cartCount = cartItems.reduce(
  (total, item) => total + (item.quantity ?? 1),
  0,
);
  const filteredMenu =
    useMemo(() => {
      switch (activeCategory) {
        case 'Popular':
          return MENU.filter(
            item =>
              item.badge ===
              'Popular'||item.badge==="New"
          );

        case 'Coffee':
          return MENU.filter(
            item =>
              item.category ===
              'Coffee',
          );

        case 'Breakfast':
          return MENU.filter(
            item =>
              item.category ===
              'Breakfast',
          );

        case 'Bakery':
          return MENU.filter(
            item =>
              item.category ===
              'Bakery',
          );

        case 'All':
        default:
          return MENU;
      }
    }, [activeCategory]);

  /* =======================================================
     HERO IMAGE ANIMATION
  ======================================================= */

  useEffect(() => {
    const animation =
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(
              heroScale,
              {
                toValue: 1.045,
                duration: 4500,
                useNativeDriver: true,
              },
            ),

            Animated.timing(
              heroTranslateY,
              {
                toValue: -5,
                duration: 4500,
                useNativeDriver: true,
              },
            ),
          ]),

          Animated.parallel([
            Animated.timing(
              heroScale,
              {
                toValue: 1,
                duration: 4500,
                useNativeDriver: true,
              },
            ),

            Animated.timing(
              heroTranslateY,
              {
                toValue: 0,
                duration: 4500,
                useNativeDriver: true,
              },
            ),
          ]),
        ]),
      );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [heroScale, heroTranslateY]);

  /* =======================================================
     ACTIONS
  ======================================================= */

  const addToCart = (item: OrderItem) => {
  setCartItems(prevItems => {
    const existingItem = prevItems.find(
      cartItem => cartItem.id === item.id,
    );

    if (existingItem) {
      return prevItems.map(cartItem =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: (cartItem.quantity ?? 1) + 1,
            }
          : cartItem,
      );
    }

    return [
      ...prevItems,
      {
        ...item,
        quantity: 1,
      },
    ];
  });
};

  const toggleLike = (
    id: number,
  ) => {
    setLikedItems(
      current =>
        current.includes(id)
          ? current.filter(
              itemId =>
                itemId !== id,
            )
          : [
              ...current,
              id,
            ],
    );
  };

  /* =======================================================
     SCROLL TO TOP
  ======================================================= */

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };

  /* =======================================================
     SCROLL TO MENU
  ======================================================= */

  const scrollToMenu = () => {
    scrollViewRef.current?.scrollTo({
      y:
        heroHeight + 150,
      animated: true,
    });
  };

  /* =======================================================
     RESERVE TABLE
  ======================================================= */

  const reserveTable = () => {
    Alert.alert(
      'Reserve a table',
      'Your table will be ready for a relaxed coffee experience.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Call Café',
          onPress: () => {
            Linking.openURL(
              'tel:+14035550188',
            );
          },
        },
      ],
    );
  };

  /* =======================================================
     OPEN MAPS
  ======================================================= */

  const openMaps = () => {
    Linking.openURL(
      'https://www.google.com/maps/search/?api=1&query=1732+17th+Avenue+SW+Calgary',
    );
  };

  /* =======================================================
     RETURN
  ======================================================= */

  return (
    <View
      style={styles.root}>

      <StatusBar
        barStyle="dark-content"
       
      />

    

        {/* =================================================
            MAIN SCROLL VIEW
        ================================================= */}

        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={
            false
          }
          bounces={true}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingBottom:
              cart > 0
                ? 155 +
                  insets.bottom
                : 125 +
                  insets.bottom,
          }}
          onScroll={event => {
            const offsetY =
              event.nativeEvent
                .contentOffset.y;

            const shouldShow =
              offsetY > 500;

            if (
              shouldShow !==
              topButtonRef.current
            ) {
              topButtonRef.current =
                shouldShow;

              setShowTopButton(
                shouldShow,
              );
            }
          }}>

          {/* =================================================
              NAVIGATION
          ================================================= */}

          <View
            style={[
              styles.nav,
              {
                paddingHorizontal:
                  horizontalPadding,
                maxWidth:
                  maxContentWidth,
                width: '100%',
                alignSelf:
                  'center',
              },
            ]}>

            <PressScale
              onPress={
                scrollToTop
              }>

              <View
                style={
                  styles.brandRow
                }>

                <View
                  style={
                    styles.brandMark
                  }>

                  <Text
                    style={
                      styles.brandMarkText
                    }>
                    C
                  </Text>

                </View>

                <View>

                  <Text
                    style={
                      styles.brand
                    }>
                    CUP & CRUMB
                  </Text>

                  <Text
                    style={
                      styles.brandSub
                    }>
                    COFFEE • BAKERY • COMMUNITY
                  </Text>

                </View>

              </View>

            </PressScale>

            {/* <PressScale
              onPress={
                addToCart
              }> */}

              <View
                style={
                  styles.cartButton
                }>

                <Icon name='concierge-bell' color={COLORS.darkCoffee} size={20}/>

                {cartCount > 0 && (
                  <View
                    style={
                      styles.cartBadge
                    }>

                    <Text
                      style={
                        styles.cartBadgeText
                      }>
                      {cartCount}
                    </Text>

                  </View>
                )}

              </View>

            {/* </PressScale> */}

          </View>

          {/* =================================================
              HERO
          ================================================= */}

          <View
            style={[
              styles.hero,
              {
                height:
                  heroHeight,

                marginHorizontal:
                  isTablet
                    ? 32
                    : 16,

                maxWidth:
                  maxContentWidth,

                alignSelf:
                  'center',

                width:
                  isTablet
                    ? '94%'
                    : 'auto',
              },
            ]}>

            <Animated.Image
              source={{
                uri:
                  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=90',
              }}
              resizeMode="cover"
              style={[
                styles.heroImage,
                {
                  transform: [
                    {
                      scale:
                        heroScale,
                    },
                    {
                      translateY:
                        heroTranslateY,
                    },
                  ],
                },
              ]}
            />

            <View
              style={
                styles.heroOverlay
              }
            />

            <View
              style={[
                styles.heroContent,
                {
                  paddingHorizontal:
                    isTablet
                      ? 48
                      : 28,

                  paddingBottom:
                    isSmallPhone
                      ? 22
                      : 30,
                },
              ]}>

              <FadeIn delay={100}>

                <View
                  style={
                    styles.pill
                  }>

                  <View
                    style={
                      styles.liveDot
                    }
                  />

                  <Text
                    style={
                      styles.pillText
                    }>
                    BREWED FRESH • OPEN DAILY
                  </Text>

                </View>

              </FadeIn>

              <FadeIn delay={250}>

                <Text
                  style={[
                    styles.heroKicker,
                    {
                      fontSize:
                        isSmallPhone
                          ? 12
                          : 15,
                    },
                  ]}>
                  YOUR DAILY
                </Text>

                <Text
                  style={[
                    styles.heroTitle,
                    {
                      fontSize:
                        heroTitleSize,

                      lineHeight:
                        heroTitleSize +
                        3,
                    },
                  ]}>
                  little ritual.
                </Text>

              </FadeIn>

              <FadeIn delay={400}>

                <Text
                  style={[
                    styles.heroText,
                    {
                      fontSize:
                        isSmallPhone
                          ? 13
                          : 15,
                    },
                  ]}>
                  Specialty coffee, slow
                  mornings and food made
                  with a little more care.
                </Text>

              </FadeIn>

              <FadeIn
                delay={550}
                style={
                  styles.heroActions
                }>

                <PressScale
                  onPress={
                    reserveTable
                  }>

                  <View
                    style={
                      styles.primaryButton
                    }>

                    <Text
                      style={
                        styles.primaryButtonText
                      }>
                      Reserve a table
                    </Text>

                    <Text
                      style={
                        styles.arrow
                      }>
                      →
                    </Text>

                  </View>

                </PressScale>

                <PressScale
                  onPress={
                    scrollToMenu
                  }>

                  <View
                    style={
                      styles.secondaryButton
                    }>

                    <Text
                      style={
                        styles.secondaryButtonText
                      }>
                      Explore menu
                    </Text>

                  </View>

                </PressScale>

              </FadeIn>

            </View>

          </View>

          {/* =================================================
              TRUST STRIP
          ================================================= */}

          <FadeIn>

            <View
              style={[
                styles.trustStrip,
                {
                  maxWidth:
                    maxContentWidth,

                  alignSelf:
                    'center',

                  width: '100%',
                },
              ]}>

              <View>

                <Text
                  style={
                    styles.trustNumber
                  }>
                  4.9
                </Text>

                <Text
                  style={
                    styles.trustLabel
                  }>
                  GOOGLE RATING
                </Text>

              </View>

              <View
                style={
                  styles.trustDivider
                }
              />

              <View>

                <Text
                  style={
                    styles.trustNumber
                  }>
                  12k+
                </Text>

                <Text
                  style={
                    styles.trustLabel
                  }>
                  HAPPY GUESTS
                </Text>

              </View>

              <View
                style={
                  styles.trustDivider
                }
              />

              <View>

                <Text
                  style={
                    styles.trustNumber
                  }>
                  100%
                </Text>

                <Text
                  style={
                    styles.trustLabel
                  }>
                  GOOD BEANS
                </Text>

              </View>

            </View>

          </FadeIn>

          {/* =================================================
              ABOUT
          ================================================= */}

          <FadeIn>

            <View
              style={[
                styles.section,
                {
                  paddingHorizontal:
                    horizontalPadding,

                  maxWidth: 900,

                  width: '100%',

                  alignSelf:
                    'center',
                },
              ]}>

              <Text
                style={
                  styles.eyebrow
                }>
                WHY CUP & CRUMB
              </Text>

              <Text
                style={[
                  styles.sectionTitle,
                  {
                    fontSize:
                      sectionTitleSize,

                    lineHeight:
                      sectionTitleSize +
                      5,
                  },
                ]}>
                A café that feels like{'\n'}
                <Text
                  style={
                    styles.italic
                  }>
                  your place.
                </Text>
              </Text>

              <Text
                style={
                  styles.body
                }>
                We built Cup & Crumb around
                the simple things that make a
                day better: beautiful coffee,
                warm pastry, good music and a
                seat you never want to leave.
              </Text>

              <PressScale
                onPress={
                  openMaps
                }>

                <View
                  style={
                    styles.textButton
                  }>

                  <Text
                    style={
                      styles.textButtonText
                    }>
                    Find your way here
                  </Text>

                  <Text
                    style={
                      styles.textArrow
                    }>
                    ↗
                  </Text>

                </View>

              </PressScale>

            </View>

          </FadeIn>

          {/* =================================================
              MENU
          ================================================= */}

          <View
            style={
              styles.menuSection
            }>

            <FadeIn>

              <View
                style={[
                  styles.menuHeader,
                  {
                    paddingHorizontal:
                      horizontalPadding,

                    maxWidth:
                      maxContentWidth,

                    width: '100%',

                    alignSelf:
                      'center',
                  },
                ]}>

                <View>

                  <Text
                    style={
                      styles.eyebrow
                    }>
                    TODAY'S FAVOURITES
                  </Text>

                  <Text
                    style={[
                      styles.sectionTitle,
                      {
                        fontSize:
                          sectionTitleSize,

                        lineHeight:
                          sectionTitleSize +
                          5,
                      },
                    ]}>
                    Made to crave.
                  </Text>

                </View>

                <Text
                  style={
                    styles.menuCount
                  }>
                  {filteredMenu.length}{' '}
                  items
                </Text>

              </View>

            </FadeIn>

            {/* =================================================
                CATEGORY FILTER
            ================================================= */}

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={
                false
              }
              nestedScrollEnabled
              contentContainerStyle={[
                styles.categoryRow,
                {
                  paddingHorizontal:
                    horizontalPadding,
                },
              ]}>

              {CATEGORIES.map(
                category => {

                  const isActive =
                    activeCategory ===
                    category;

                  return (
                    <PressScale
                      key={
                        category
                      }
                      onPress={() =>
                        setActiveCategory(
                          category,
                        )
                      }>

                      <View
                        style={[
                          styles.categoryChip,
                          isActive &&
                            styles.categoryChipActive,
                        ]}>

                        <Text
                          style={[
                            styles.categoryText,
                            isActive &&
                              styles.categoryTextActive,
                          ]}>
                          {category}
                        </Text>

                      </View>

                    </PressScale>
                  );
                },
              )}

            </ScrollView>

            {/* =================================================
                MENU GRID
            ================================================= */}

           {/* <View
  style={[
    styles.menuGrid,
    {
      paddingHorizontal: isTablet ? 32 : 16,
      maxWidth: maxContentWidth,
      width: '100%',
      alignSelf: 'center',
    },
  ]}> */}

 <FlatList
  data={filteredMenu}
  keyExtractor={item => item.id.toString()}
  numColumns={isTablet ? 3 : 2}
  scrollEnabled={false}
  contentContainerStyle={[
    styles.menuListContent,
    {
      width: '100%',
      maxWidth: maxContentWidth,
      alignSelf: 'center',
      paddingHorizontal: isTablet ? 20 : 10,
    },
  ]}
  columnWrapperStyle={
    filteredMenu.length > 1
      ? {
          justifyContent: 'center',
          gap: isTablet ? 20 : 12,
        }
      : undefined
  }
  renderItem={({item}) => (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        minWidth: 0,marginBottom:10
      }}
    >
      <MenuItemCard
        item={item}
        isLiked={likedItems.includes(item.id)}
        onToggleLike={() => toggleLike(item.id)}
      onAddToCart={() =>
  addToCart({
    id: item.id,
    name: item.name,
    price:item.price,
    quantity: 1,
  })
}
      />
    </View>
  )}
/>
{/* </View> */}

          </View>

          {/* =================================================
              FEATURE BANNER
          ================================================= */}

          <FadeIn>

            <View
              style={[
                styles.featureBanner,
                {
                  marginHorizontal:
                    isTablet
                      ? 32
                      : 16,

                  maxWidth:
                    maxContentWidth,

                  width:
                    isTablet
                      ? '94%'
                      : undefined,

                  alignSelf:
                    'center',
                },
              ]}>

              <Image
                source={{
                  uri:
                    'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85',
                }}
                resizeMode="cover"
                style={
                  styles.featureImage
                }
              />

              <View
                style={
                  styles.featureShade
                }
              />

              <View
                style={
                  styles.featureContent
                }>

                <Text
                  style={
                    styles.featureKicker
                  }>
                  WEEKEND SPECIAL
                </Text>

                <Text
                  style={
                    styles.featureTitle
                  }>
                  Brunch, but{'\n'}
                  make it slow.
                </Text>

                <Text
                  style={
                    styles.featureText
                  }>
                  Saturdays & Sundays · 8am — 2pm
                </Text>

                <PressScale
                  onPress={
                    reserveTable
                  }>

                  <View
                    style={
                      styles.lightButton
                    }>

                    <Text
                      style={
                        styles.lightButtonText
                      }>
                      Book brunch →
                    </Text>

                  </View>

                </PressScale>

              </View>

            </View>

          </FadeIn>

          {/* =================================================
              TESTIMONIAL
          ================================================= */}

          <FadeIn>

            <View
              style={[
                styles.quoteSection,
                {
                  paddingHorizontal:
                    horizontalPadding,

                  maxWidth: 900,

                  width: '100%',

                  alignSelf:
                    'center',
                },
              ]}>

              <Text
                style={
                  styles.quoteMark
                }>
                “
              </Text>

              <Text
                style={[
                  styles.quote,
                  {
                    fontSize:
                      isSmallPhone
                        ? 18
                        : isTablet
                        ? 26
                        : 22,
                  },
                ]}>
                The kind of café where one
                coffee accidentally becomes
                three hours. The latte is
                excellent, but the atmosphere
                is the real reason I keep
                coming back.
              </Text>

              <View
                style={
                  styles.personRow
                }>

                <View
                  style={
                    styles.avatar
                  }>

                  <Text
                    style={
                      styles.avatarText
                    }>
                    AM
                  </Text>

                </View>

                <View>

                  <Text
                    style={
                      styles.personName
                    }>
                    Ava Mitchell
                  </Text>

                  <Text
                    style={
                      styles.personRole
                    }>
                    LOCAL GUIDE · 5.0 ★
                  </Text>

                </View>

              </View>

            </View>

          </FadeIn>

          {/* =================================================
              FOOTER CTA
          ================================================= */}

          <FadeIn>

            <View
              style={[
                styles.footerCta,
                {
                  marginHorizontal:
                    isTablet
                      ? 32
                      : 16,

                  maxWidth:
                    maxContentWidth,

                  width:
                    isTablet
                      ? '94%'
                      : undefined,

                  alignSelf:
                    'center',
                },
              ]}>

              <Text
                style={
                  styles.eyebrowLight
                }>
                COME SAY HELLO
              </Text>

              <Text
                style={[
                  styles.footerTitle,
                  {
                    fontSize:
                      isSmallPhone
                        ? 34
                        : isTablet
                        ? 50
                        : 42,

                    lineHeight:
                      isSmallPhone
                        ? 38
                        : isTablet
                        ? 54
                        : 46,
                  },
                ]}>
                Your table is waiting.
              </Text>

              <Text
                style={
                  styles.footerText
                }>
                1732 17th Ave SW · Calgary, AB{'\n'}
                Mon–Fri 7am–7pm · Sat–Sun 8am–6pm
              </Text>

              <PressScale
                onPress={
                  reserveTable
                }>

                <View
                  style={
                    styles.footerButton
                  }>

                  <Text
                    style={
                      styles.footerButtonText
                    }>
                    Reserve a table
                  </Text>

                  <Text
                    style={
                      styles.footerArrow
                    }>
                    →
                  </Text>

                </View>

              </PressScale>

              <Text
                style={
                  styles.copyright
                }>
                © 2026 CUP & CRUMB
              </Text>

            </View>

          </FadeIn>

        </ScrollView>

        {/* =================================================
            BACK TO TOP
        ================================================= */}

        {showTopButton && (
          <PressScale
            onPress={
              scrollToTop
            }
            style={[
              styles.floatingTop,
              {
                right:
                  isTablet
                    ? 30
                    : 18,

                bottom:
                  insets.bottom +
                  (cart > 0
                    ? 95
                    : 20),
              },
            ]}>

            <View
              style={
                styles.topCircle
              }>

              <Text
                style={
                  styles.topText
                }>
                ↑
              </Text>

            </View>

          </PressScale>
        )}

        {/* =================================================
            FLOATING ORDER BAR
        ================================================= */}

     {cartCount > 0 && (
  <View
    pointerEvents="box-none"
    style={[
      styles.orderBarContainer,
      {
        bottom: insets.bottom + 10,
      },
    ]}
  >
    <FadeIn>
      <View style={styles.orderBar}>

        <View style={styles.orderTextContainer}>
          <Text
            numberOfLines={1}
            style={styles.orderTitle}
          >
            Ready when you are
          </Text>

          <Text
            numberOfLines={1}
            style={styles.orderSub}
          >
            {cartCount}{' '}
            {cartCount === 1 ? 'item' : 'items'} in your order
          </Text>
        </View>

        <PressScale
          onPress={() => setShowOrderPopup(true)}
        >
          <View style={styles.viewOrderButton}>
            <Text style={styles.orderButtonText}>
              View order →
            </Text>
          </View>
        </PressScale>

      </View>
    </FadeIn>
  </View>
)}

     <OrderPopup
  visible={showOrderPopup}
  items={cartItems}
  onClose={() => setShowOrderPopup(false)}
  onCheckout={() => {
    setShowOrderPopup(false);

    // Your checkout logic here
  }}
/>

    </View>
  );
}
