import { StyleSheet } from "react-native";
import { COLORS } from "./colors";

  const styles = StyleSheet.create({

  root: {
    flex: 1,
    backgroundColor:
      COLORS.cream,
  },

  safeArea: {
    flex: 1,
    backgroundColor:
      COLORS.cream,
  },

  /* =======================================================
     NAVIGATION
  ======================================================= */

  nav: {
    minHeight: 72,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  brandMark: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor:
      COLORS.espresso,
    alignItems: 'center',
    justifyContent:
      'center',
    marginRight: 10,
  },

  brandMarkText: {
    color: COLORS.cream,
    fontSize: 23,
    fontWeight: '900',
  },

  brand: {
    color: COLORS.espresso,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.4,
  },

  brandSub: {
    color: COLORS.muted,
    fontSize: 7,
    letterSpacing: 1,
    marginTop: 3,
  },

  cartButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor:
      COLORS.line,
    backgroundColor:
      COLORS.paper,
    alignItems: 'center',
    justifyContent:
      'center',
  },

  cartIcon: {
    fontSize: 18,
  },

  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor:
      COLORS.caramel,
    alignItems: 'center',
    justifyContent:
      'center',
  },

  cartBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '900',
  },

  /* =======================================================
     HERO
  ======================================================= */
menuListContent: {
  paddingBottom: 10,
},

menuRow: {
  justifyContent: 'space-between',
},
  hero: {
    minHeight: 460,
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor:
      COLORS.espresso,
  },

  heroImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },

  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor:
      'rgba(35,22,15,0.56)',
  },

  heroContent: {
    flex: 1,
    justifyContent:
      'flex-end',
  },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf:
      'flex-start',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor:
      'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor:
      'rgba(255,255,255,0.25)',
    marginBottom: 16,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor:
      '#C5E39E',
    marginRight: 7,
  },

  pillText: {
    color: COLORS.white,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  heroKicker: {
    color: '#F0DDC7',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 3,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 56,
    lineHeight: 59,
    fontWeight: '900',
    letterSpacing: -2,
    marginBottom: 12,
  },

  heroText: {
    color:
      'rgba(255,255,255,0.85)',
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 400,
  },

  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 21,
  },

  primaryButton: {
    backgroundColor:
      COLORS.cream,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
  },

  primaryButtonText: {
    color: COLORS.espresso,
    fontSize: 13,
    fontWeight: '900',
  },

  arrow: {
    color: COLORS.espresso,
    fontSize: 18,
    marginLeft: 13,
  },

  secondaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginLeft: 7,
  },

  secondaryButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },

  /* =======================================================
     TRUST
  ======================================================= */

  trustStrip: {
    paddingVertical: 28,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-around',
    borderBottomWidth: 1,
    borderBottomColor:
      COLORS.line,
  },

  trustNumber: {
    color: COLORS.espresso,
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center',
  },

  trustLabel: {
    color: COLORS.muted,
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 4,
    textAlign: 'center',
  },

  trustDivider: {
    width: 1,
    height: 35,
    backgroundColor:
      COLORS.line,
  },

  /* =======================================================
     ABOUT
  ======================================================= */

  section: {
    paddingTop: 65,
    paddingBottom: 55,
  },

  eyebrow: {
    color: COLORS.caramel,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 13,
  },

  sectionTitle: {
    color: COLORS.espresso,
    fontSize: 37,
    lineHeight: 42,
    fontWeight: '900',
    letterSpacing: -1.3,
  },

  italic: {
    fontStyle: 'italic',
    fontWeight: '500',
  },

  body: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 25,
    marginTop: 18,
  },

  textButton: {
    alignSelf:
      'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor:
      COLORS.espresso,
  },

  textButtonText: {
    color: COLORS.espresso,
    fontSize: 13,
    fontWeight: '900',
  },

  textArrow: {
    color: COLORS.espresso,
    fontSize: 17,
    marginLeft: 10,
  },

  /* =======================================================
     MENU
  ======================================================= */

  menuSection: {
    paddingBottom: 55,
  },

  menuHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent:
      'space-between',
  },

  menuCount: {
    color: COLORS.muted,
    fontSize: 10,
    marginBottom: 5,
  },

  categoryRow: {
    paddingTop: 20,
    paddingBottom: 20,
    gap: 8,
  },

  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor:
      COLORS.paper,
    borderWidth: 1,
    borderColor:
      COLORS.line,
  },

  categoryChipActive: {
    backgroundColor:
      COLORS.espresso,
    borderColor:
      COLORS.espresso,
  },

  categoryText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '800',
  },

  categoryTextActive: {
    color: COLORS.white,
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent:
      'space-between',
  },

  foodCard: {
    backgroundColor:
      COLORS.paper,
    borderRadius: 21,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor:
      '#EEE4DA',
  },

  foodImageWrap: {
    height: 180,
    position: 'relative',
  },

  foodImage: {
    width: '100%',
    height: '100%',
  },

  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor:
      'rgba(255,253,249,0.93)',
  },

  badgeText: {
    color: COLORS.espresso,
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  likeButton: {
    position: 'absolute',
    top: 9,
    right: 9,
  },

  likeCircle: {
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor:
      'rgba(255,253,249,0.95)',
    alignItems: 'center',
    justifyContent:
      'center',
  },

  heart: {
    color: COLORS.espresso,
    fontSize: 18,
  },

  heartLiked: {
    color: COLORS.red,
  },

  foodInfo: {
    padding: 12,
  },

  foodTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent:
      'space-between',
  },

  foodName: {
    color: COLORS.espresso,
    fontSize: 15,
    fontWeight: '900',
    flex: 1,
    paddingRight: 5,
  },

  foodPrice: {
    color: COLORS.caramel,
    fontSize: 12,
    fontWeight: '900',
  },

  foodDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
    minHeight: 30,
  },

  addButton: {
    height: 35,
    marginTop: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor:
      COLORS.cream,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
  },

  addText: {
    color: COLORS.espresso,
    fontSize: 10,
    fontWeight: '900',
  },

  addPlus: {
    color: COLORS.caramel,
    fontSize: 18,
    fontWeight: '700',
  },

  /* =======================================================
     FEATURE
  ======================================================= */

  featureBanner: {
    height: 450,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor:
      COLORS.espresso,
  },

  featureImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },

  featureShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor:
      'rgba(38,25,17,0.54)',
  },

  featureContent: {
    flex: 1,
    justifyContent:
      'flex-end',
    padding: 28,
  },

  featureKicker: {
    color: '#DAB996',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },

  featureTitle: {
    color: COLORS.white,
    fontSize: 41,
    lineHeight: 43,
    fontWeight: '900',
    letterSpacing: -1,
    marginTop: 8,
  },

  featureText: {
    color:
      'rgba(255,255,255,0.76)',
    fontSize: 12,
    marginTop: 10,
    marginBottom: 18,
  },

  lightButton: {
    alignSelf:
      'flex-start',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor:
      COLORS.cream,
  },

  lightButtonText: {
    color: COLORS.espresso,
    fontSize: 12,
    fontWeight: '900',
  },

  /* =======================================================
     TESTIMONIAL
  ======================================================= */

  quoteSection: {
    paddingVertical: 72,
    alignItems: 'center',
  },

  quoteMark: {
    height: 55,
    color: COLORS.caramel,
    fontSize: 65,
    fontWeight: '900',
  },

  quote: {
    color: COLORS.espresso,
    fontSize: 22,
    lineHeight: 32,
    fontWeight: '600',
    textAlign: 'center',
  },

  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 26,
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor:
      COLORS.sage,
    alignItems: 'center',
    justifyContent:
      'center',
    marginRight: 10,
  },

  avatarText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '900',
  },

  personName: {
    color: COLORS.espresso,
    fontSize: 12,
    fontWeight: '900',
  },

  personRole: {
    color: COLORS.muted,
    fontSize: 8,
    letterSpacing: 0.7,
    marginTop: 3,
  },

  /* =======================================================
     FOOTER
  ======================================================= */

  footerCta: {
    minHeight: 390,
    borderRadius: 29,
    backgroundColor:
      COLORS.espresso,
    padding: 28,
    justifyContent:
      'center',
  },

  eyebrowLight: {
    color: '#D8B28F',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 14,
  },

  footerTitle: {
    color: COLORS.white,
    fontSize: 42,
    lineHeight: 46,
    fontWeight: '900',
    letterSpacing: -1.2,
  },

  footerText: {
    color:
      'rgba(255,255,255,0.66)',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 15,
  },

  footerButton: {
    alignSelf:
      'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      COLORS.cream,
    borderRadius: 13,
    paddingVertical: 14,
    paddingHorizontal: 17,
    marginTop: 24,
  },

  footerButtonText: {
    color: COLORS.espresso,
    fontSize: 12,
    fontWeight: '900',
  },

  footerArrow: {
    color: COLORS.espresso,
    fontSize: 18,
    marginLeft: 13,
  },

  copyright: {
    color:
      'rgba(255,255,255,0.3)',
    fontSize: 8,
    letterSpacing: 1.3,
    marginTop: 45,
  },

  /* =======================================================
     BACK TO TOP
  ======================================================= */

  floatingTop: {
    position: 'absolute',
    zIndex: 50,
    elevation: 20,
  },

  topCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor:
      COLORS.espresso,
    alignItems: 'center',
    justifyContent:
      'center',

    elevation: 8,

    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  topText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
  },

  /* =======================================================
     FLOATING ORDER BAR
  ======================================================= */

  orderBarContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    zIndex: 40,
    elevation: 20,
  },

  orderBar: {
    backgroundColor:
      COLORS.paper,
    borderRadius: 18,
    padding: 11,
    paddingLeft: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',

    elevation: 10,

    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  orderTextContainer: {
    flex: 1,
    minWidth: 0,
    marginRight: 10,
  },

  orderTitle: {
    color: COLORS.espresso,
    fontSize: 12,
    fontWeight: '900',
  },

  orderSub: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 2,
  },
viewOrderButton: {
  backgroundColor: '#C98252',
  paddingVertical: 13,
  paddingHorizontal: 24,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
},

viewOrderButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '700',
},

modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 20,
},

orderModal: {
  width: '100%',
  maxWidth: 520,
  maxHeight: '80%',
  backgroundColor: '#FFF8F0',
  borderRadius: 22,
  overflow: 'hidden',
},

orderModalHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 22,
  paddingTop: 20,
  paddingBottom: 16,
  borderBottomWidth: 1,
  borderBottomColor: '#EADFD5',
},

orderModalTitle: {
  fontSize: 24,
  fontWeight: '800',
  color: '#4A2C1A',
},

orderModalSubtitle: {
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

closeButtonText: {
  fontSize: 27,
  lineHeight: 29,
  color: '#4A2C1A',
  fontWeight: '400',
},

orderItemsList: {
  paddingHorizontal: 20,
},

orderItem: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 16,
  borderBottomWidth: 1,
  borderBottomColor: '#EADFD5',
},

orderItemInfo: {
  flex: 1,
  paddingRight: 10,
},

orderItemName: {
  fontSize: 16,
  fontWeight: '700',
  color: '#4A2C1A',
},

orderItemPrice: {
  marginTop: 4,
  fontSize: 13,
  color: '#927866',
},

quantityContainer: {
  minWidth: 55,
  alignItems: 'center',
},

quantityText: {
  fontSize: 14,
  fontWeight: '600',
  color: '#6B4A36',
},

orderItemTotal: {
  minWidth: 70,
  textAlign: 'right',
  fontSize: 16,
  fontWeight: '700',
  color: '#4A2C1A',
},

emptyOrderContainer: {
  alignItems: 'center',
  justifyContent: 'center',
  paddingVertical: 50,
  paddingHorizontal: 20,
},

emptyOrderIcon: {
  fontSize: 45,
  marginBottom: 12,
},

emptyOrderTitle: {
  fontSize: 19,
  fontWeight: '700',
  color: '#4A2C1A',
},

emptyOrderText: {
  marginTop: 6,
  fontSize: 14,
  color: '#927866',
  textAlign: 'center',
},

orderSummary: {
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

summaryLabel: {
  fontSize: 14,
  color: '#927866',
},

summaryValue: {
  fontSize: 14,
  fontWeight: '600',
  color: '#6B4A36',
},

summaryDivider: {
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

checkoutButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '700',
},
  orderButton: {
    backgroundColor:
      COLORS.espresso,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },

  orderButtonText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '900',
  },
});
export default styles;