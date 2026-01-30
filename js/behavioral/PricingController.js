/**
 * PricingController Class
 * Implements Table-Based Construction Design: Ticket Pricing Logic
 */

// ================================================================
// PRICING DECISION TABLES
// ================================================================

/**
 * Base Price Table
 * Rows: Ticket Types
 * Columns: Day Types
 */
const BasePriceTable = {
  adult: {
    weekday: 19.0,
    weekend: 22.0,
    holiday: 25.0,
    default: 19.0,
  },
  child: {
    weekday: 12.0,
    weekend: 14.0,
    holiday: 16.0,
    default: 12.0,
  },
  senior: {
    weekday: 15.0,
    weekend: 17.0,
    holiday: 19.0,
    default: 15.0,
  },
  student: {
    weekday: 14.0,
    weekend: 16.0,
    holiday: 18.0,
    default: 14.0,
  },
};

/**
 * Time Slot Modifier Table
 * Returns percentage modifier (positive = increase, negative = discount)
 */
const TimeSlotModifiers = {
  matinee: {
    // Before 12:00 PM
    modifier: -15,
    description: "Matinee Discount",
    timeRange: { start: 0, end: 12 },
  },
  regular: {
    // 12:00 PM - 6:00 PM
    modifier: 0,
    description: "Regular Pricing",
    timeRange: { start: 12, end: 18 },
  },
  evening: {
    // 6:00 PM - 9:00 PM
    modifier: 10,
    description: "Evening Premium",
    timeRange: { start: 18, end: 21 },
  },
  latenight: {
    // After 9:00 PM
    modifier: -10,
    description: "Late Night Discount",
    timeRange: { start: 21, end: 24 },
  },
};

/**
 * Hall Type Surcharge Table
 */
const HallSurcharges = {
  standard: {
    surcharge: 0.0,
    description: "Standard Hall",
  },
  premium: {
    surcharge: 5.0,
    description: "Premium Seating",
  },
  imax: {
    surcharge: 8.0,
    description: "IMAX Experience",
  },
  "3d": {
    surcharge: 6.0,
    description: "3D Experience",
  },
  imax3d: {
    surcharge: 12.0,
    description: "IMAX 3D Experience",
  },
};

/**
 * Promotion Codes Table
 */
const PromotionCodes = {
  WELCOME10: {
    type: "percentage",
    value: 10,
    description: "Welcome 10% Off",
    minPurchase: 0,
    maxDiscount: 20,
    validUntil: "2026-12-31",
  },
  MEMBER15: {
    type: "percentage",
    value: 15,
    description: "Member 15% Off",
    minPurchase: 30,
    maxDiscount: 30,
    validUntil: "2026-12-31",
  },
  FLAT5: {
    type: "fixed",
    value: 5,
    description: "RM5 Off",
    minPurchase: 25,
    maxDiscount: 5,
    validUntil: "2026-12-31",
  },
  STUDENT20: {
    type: "percentage",
    value: 20,
    description: "Student 20% Off",
    minPurchase: 0,
    maxDiscount: 25,
    validUntil: "2026-12-31",
    ticketTypeRestriction: ["student"],
  },
  FAMILY25: {
    type: "percentage",
    value: 25,
    description: "Family Bundle 25% Off",
    minPurchase: 50,
    maxDiscount: 50,
    validUntil: "2026-12-31",
    minTickets: 4,
  },
};

/**
 * Holiday Dates Table (Malaysia Public Holidays 2026)
 */
const HolidayDates = [
  "2026-01-01", // New Year
  "2026-01-29", // Chinese New Year
  "2026-01-30", // Chinese New Year
  "2026-02-01", // Federal Territory Day
  "2026-03-20", // Nuzul Al-Quran
  "2026-04-03", // Good Friday
  "2026-04-10", // Hari Raya Aidilfitri
  "2026-04-11", // Hari Raya Aidilfitri
  "2026-05-01", // Labour Day
  "2026-05-08", // Wesak Day
  "2026-06-06", // Yang di-Pertuan Agong Birthday
  "2026-06-17", // Hari Raya Haji
  "2026-07-07", // Awal Muharram
  "2026-08-31", // Merdeka Day
  "2026-09-15", // Prophet Muhammad Birthday
  "2026-09-16", // Malaysia Day
  "2026-10-29", // Deepavali
  "2026-12-25", // Christmas
];

// ================================================================
// PRICING CONTROLLER CLASS
// ================================================================

/**
 * PricingController Class
 * Implements Table-Based Construction Design
 */
class PricingController {
  constructor() {
    this.basePriceTable = BasePriceTable;
    this.timeSlotModifiers = TimeSlotModifiers;
    this.hallSurcharges = HallSurcharges;
    this.promotionCodes = PromotionCodes;
    this.holidayDates = HolidayDates;
  }

  // ================================================================
  // LOOKUP METHODS - Table-Driven Approach
  // ================================================================

  /**
   * Determine day type using table lookup
   */
  getDayType(date) {
    const dateObj = new Date(date);
    const dateString = dateObj.toISOString().split("T")[0];
    const dayOfWeek = dateObj.getDay();

    // Check holiday table
    if (this.holidayDates.includes(dateString)) {
      return "holiday";
    }

    // Weekend check (Saturday = 6, Sunday = 0)
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      return "weekend";
    }

    return "weekday";
  }

  /**
   * Determine time slot using table lookup
   */
  getTimeSlot(time) {
    let hour;

    if (typeof time === "string") {
      // Parse time string like "11:55 PM" or "14:30"
      const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
      if (match) {
        hour = parseInt(match[1]);
        if (match[3]) {
          // 12-hour format
          if (match[3].toUpperCase() === "PM" && hour !== 12) {
            hour += 12;
          } else if (match[3].toUpperCase() === "AM" && hour === 12) {
            hour = 0;
          }
        }
      }
    } else {
      hour = time;
    }

    // Lookup in time slot table
    for (const [slot, config] of Object.entries(this.timeSlotModifiers)) {
      if (hour >= config.timeRange.start && hour < config.timeRange.end) {
        return slot;
      }
    }

    return "regular";
  }

  /**
   * Get base price from table
   */
  getBasePrice(ticketType, dayType) {
    const type = ticketType.toLowerCase();
    const day = dayType.toLowerCase();

    // Table lookup with fallback
    if (this.basePriceTable[type]) {
      return (
        this.basePriceTable[type][day] || this.basePriceTable[type].default
      );
    }

    // Default fallback
    return this.basePriceTable.adult.default;
  }

  /**
   * Get time slot modifier from table
   */
  getTimeSlotModifier(timeSlot) {
    const slot = timeSlot.toLowerCase();
    return this.timeSlotModifiers[slot]?.modifier || 0;
  }

  /**
   * Get hall surcharge from table
   */
  getHallSurcharge(hallType) {
    const type = hallType.toLowerCase().replace(/\s+/g, "");
    return this.hallSurcharges[type]?.surcharge || 0;
  }

  /**
   * Validate and get promotion from table
   */
  getPromotion(promoCode, ticketType, ticketCount, currentTotal) {
    const code = promoCode.toUpperCase();
    const promo = this.promotionCodes[code];

    if (!promo) {
      return { valid: false, reason: "Invalid promotion code" };
    }

    // Check validity date
    if (new Date() > new Date(promo.validUntil)) {
      return { valid: false, reason: "Promotion code has expired" };
    }

    // Check minimum purchase
    if (currentTotal < promo.minPurchase) {
      return {
        valid: false,
        reason: `Minimum purchase of RM${promo.minPurchase} required`,
      };
    }

    // Check ticket type restriction
    if (
      promo.ticketTypeRestriction &&
      !promo.ticketTypeRestriction.includes(ticketType.toLowerCase())
    ) {
      return {
        valid: false,
        reason: `This code is only valid for ${promo.ticketTypeRestriction.join(", ")} tickets`,
      };
    }

    // Check minimum ticket count
    if (promo.minTickets && ticketCount < promo.minTickets) {
      return {
        valid: false,
        reason: `Minimum ${promo.minTickets} tickets required`,
      };
    }

    return { valid: true, ...promo };
  }

  // ================================================================
  // PRICE CALCULATION - Using Decision Tables
  // ================================================================

  /**
   * Calculate final price using table-driven approach
   *
   * This method replaces complex nested if-else statements with
   * simple table lookups, making the logic more maintainable.
   *
   * ORIGINAL COMPLEX CONDITIONAL (What we're replacing):
   *
   * if (ticketType === 'adult') {
   *   if (dayType === 'weekday') {
   *     price = 19.00;
   *   } else if (dayType === 'weekend') {
   *     price = 22.00;
   *   } else if (dayType === 'holiday') {
   *     price = 25.00;
   *   }
   * } else if (ticketType === 'child') {
   *   if (dayType === 'weekday') {
   *     price = 12.00;
   *   } else if (dayType === 'weekend') {
   *     price = 14.00;
   *   }
   *   // ... and so on for all combinations
   * }
   *
   */
  calculatePrice(options) {
    const {
      ticketType = "adult",
      date = new Date(),
      time = "12:00",
      hallType = "standard",
      quantity = 1,
      promoCode = null,
    } = options;

    console.log(
      "[PricingController] Calculating price using Decision Tables...",
    );
    console.log("[PricingController] Input:", {
      ticketType,
      date,
      time,
      hallType,
      quantity,
      promoCode,
    });

    // Step 1: Determine day type from table
    const dayType = this.getDayType(date);
    console.log(`[PricingController] Day Type Lookup: ${dayType}`);

    // Step 2: Get base price from table
    const basePrice = this.getBasePrice(ticketType, dayType);
    console.log(
      `[PricingController] Base Price Lookup [${ticketType}][${dayType}]: RM${basePrice.toFixed(2)}`,
    );

    // Step 3: Get time slot modifier from table
    const timeSlot = this.getTimeSlot(time);
    const timeModifier = this.getTimeSlotModifier(timeSlot);
    const timeAdjustment = basePrice * (timeModifier / 100);
    console.log(
      `[PricingController] Time Slot Modifier Lookup [${timeSlot}]: ${timeModifier}%`,
    );

    // Step 4: Get hall surcharge from table
    const hallSurcharge = this.getHallSurcharge(hallType);
    console.log(
      `[PricingController] Hall Surcharge Lookup [${hallType}]: RM${hallSurcharge.toFixed(2)}`,
    );

    // Step 5: Calculate unit price
    const unitPrice = basePrice + timeAdjustment + hallSurcharge;
    const subtotal = unitPrice * quantity;
    console.log(`[PricingController] Unit Price: RM${unitPrice.toFixed(2)}`);
    console.log(
      `[PricingController] Subtotal (${quantity} tickets): RM${subtotal.toFixed(2)}`,
    );

    // Step 6: Apply promotion from table (if provided)
    let discount = 0;
    let promoInfo = null;

    if (promoCode) {
      promoInfo = this.getPromotion(promoCode, ticketType, quantity, subtotal);

      if (promoInfo.valid) {
        if (promoInfo.type === "percentage") {
          discount = Math.min(
            subtotal * (promoInfo.value / 100),
            promoInfo.maxDiscount,
          );
        } else {
          discount = Math.min(promoInfo.value, promoInfo.maxDiscount);
        }
        console.log(
          `[PricingController] Promotion Applied [${promoCode}]: -RM${discount.toFixed(2)}`,
        );
      } else {
        console.log(
          `[PricingController] Promotion Invalid: ${promoInfo.reason}`,
        );
      }
    }

    // Step 7: Calculate final total
    const total = Math.max(0, subtotal - discount);

    // Return detailed breakdown
    const result = {
      ticketType,
      dayType,
      timeSlot,
      hallType,
      quantity,
      pricing: {
        basePrice,
        timeModifier: `${timeModifier}%`,
        timeAdjustment,
        hallSurcharge,
        unitPrice,
        subtotal,
        discount,
        total,
      },
      promotion: promoInfo,
      formatted: {
        basePrice: `RM ${basePrice.toFixed(2)}`,
        unitPrice: `RM ${unitPrice.toFixed(2)}`,
        subtotal: `RM ${subtotal.toFixed(2)}`,
        discount: `RM ${discount.toFixed(2)}`,
        total: `RM ${total.toFixed(2)}`,
      },
    };

    console.log("[PricingController] Final Price:", result.formatted.total);
    return result;
  }
}

// Create global instance
const pricingController = new PricingController();

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PricingController,
    BasePriceTable,
    TimeSlotModifiers,
    HallSurcharges,
    PromotionCodes,
    HolidayDates,
  };
}
