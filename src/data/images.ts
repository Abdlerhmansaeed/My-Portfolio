export interface AppShot {
  src: string;
  width: number;
  height: number;
  group?: string;
  label?: string;
}

export class AppImages {
  static ebnElbaladLogo = "/assets/images/ebnElbaldLogo.webp";
  static superFitnessLogo = "/assets/images/fitness/super-fitness-logo.png";
  static floweryLogo = "/assets/images/flowery/flowery-logo.png";
  static bidgoUserImage = "/assets/images/BidgoUserImage.png";
  static bidgoDriverImage = "/assets/images/bedgoDriverImage.png";
  static flashLogo = "/assets/images/flash/flash-logo.webp";

  static flashScreenshots: AppShot[] = [
    { src: "/assets/images/flash/flash-1.webp", width: 720, height: 1280, label: "Restaurants & cafes" },
    { src: "/assets/images/flash/flash-2.webp", width: 720, height: 1280, label: "Live order tracking" },
    { src: "/assets/images/flash/flash-3.webp", width: 720, height: 1280, label: "Full menu with prices" },
    { src: "/assets/images/flash/flash-4.webp", width: 720, height: 1280, label: "One-tap add to cart" },
  ];

  static ebnElbaladPartnerScreenshots: AppShot[] = [
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-partner-1.jpg",
      width: 900,
      height: 1600,
      group: "Partner App",
      label: "Analytics & Live Orders",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-partner-2.jpg",
      width: 900,
      height: 1600,
      group: "Partner App",
      label: "Wallet & Payouts",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-partner-3.jpg",
      width: 900,
      height: 1600,
      group: "Partner App",
      label: "Store Config & Menu",
    },
  ];

  static ebnElbaladCustomerScreenshots: AppShot[] = [
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-1.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Home & Categories",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-2.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Smart Search",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-3.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Magic Button · Buy & Deliver",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-4.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Magic Button · Courier",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-5.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Nearby Stores",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-6.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Deals & Products",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-7.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Store Catalog",
    },
    {
      src: "/assets/images/ebn-el-balad/ebn-el-balad-8.png",
      width: 810,
      height: 1440,
      group: "Customer App",
      label: "Live Order Tracking",
    },
  ];

  static ebnElbaladScreenshots: AppShot[] = [
    ...AppImages.ebnElbaladCustomerScreenshots,
    ...AppImages.ebnElbaladPartnerScreenshots,
  ];

  static superFitnessScreenshots: AppShot[] = [
    {
      src: "/assets/images/fitness/app-tour-home.webp",
      width: 750,
      height: 2056,
      group: "App tour",
      label: "Home dashboard",
    },
    {
      src: "/assets/images/fitness/app-tour-gym.webp",
      width: 750,
      height: 1622,
      group: "App tour",
      label: "Gym categories",
    },
    {
      src: "/assets/images/fitness/app-tour-workouts.webp",
      width: 750,
      height: 1622,
      group: "App tour",
      label: "Workouts",
    },
    {
      src: "/assets/images/fitness/app-tour-exercise.webp",
      width: 750,
      height: 1728,
      group: "App tour",
      label: "Exercise detail",
    },
    {
      src: "/assets/images/fitness/app-tour-food.webp",
      width: 750,
      height: 1622,
      group: "App tour",
      label: "Food recommendations",
    },
    {
      src: "/assets/images/fitness/app-tour-meal-details.webp",
      width: 750,
      height: 1624,
      group: "App tour",
      label: "Meal details",
    },
    {
      src: "/assets/images/fitness/app-tour-ai-coach.webp",
      width: 750,
      height: 1624,
      group: "App tour",
      label: "AI coach",
    },
    {
      src: "/assets/images/fitness/app-tour-smart-coach.webp",
      width: 750,
      height: 1624,
      group: "App tour",
      label: "Smart Coach chat",
    },
    {
      src: "/assets/images/fitness/onboarding-1.webp",
      width: 750,
      height: 1624,
      group: "Onboarding",
      label: "Onboarding · Discipline",
    },
    {
      src: "/assets/images/fitness/onboarding-2.webp",
      width: 750,
      height: 1624,
      group: "Onboarding",
      label: "Onboarding · Fitness",
    },
    {
      src: "/assets/images/fitness/onboarding-3.webp",
      width: 750,
      height: 1624,
      group: "Onboarding",
      label: "Onboarding · No excuses",
    },
    {
      src: "/assets/images/fitness/onboarding-login.webp",
      width: 750,
      height: 1624,
      group: "Onboarding",
      label: "Login",
    },
    {
      src: "/assets/images/fitness/onboarding-register.webp",
      width: 750,
      height: 1624,
      group: "Onboarding",
      label: "Create account",
    },
    {
      src: "/assets/images/fitness/onboarding-goal.webp",
      width: 750,
      height: 1624,
      group: "Onboarding",
      label: "Personal plan · Goal",
    },
    {
      src: "/assets/images/fitness/profile-overview.webp",
      width: 750,
      height: 1622,
      group: "Profile",
      label: "Profile",
    },
    {
      src: "/assets/images/fitness/profile-edit.webp",
      width: 750,
      height: 1622,
      group: "Profile",
      label: "Edit profile",
    },
    {
      src: "/assets/images/fitness/profile-activity.webp",
      width: 750,
      height: 1624,
      group: "Profile",
      label: "Edit activity level",
    },
  ];

  static floweryEcomScreenshots: AppShot[] = [
    { src: "/assets/images/flowery/ecom-home.webp", width: 750, height: 1704, group: "Shop", label: "Home" },
    { src: "/assets/images/flowery/ecom-categories.webp", width: 750, height: 1624, group: "Shop", label: "Categories" },
    { src: "/assets/images/flowery/ecom-category-filters.webp", width: 750, height: 1624, group: "Shop", label: "Category filters" },
    { src: "/assets/images/flowery/ecom-sort-filter.webp", width: 750, height: 1624, group: "Shop", label: "Sort by" },
    { src: "/assets/images/flowery/ecom-search.webp", width: 750, height: 1624, group: "Shop", label: "Search results" },
    { src: "/assets/images/flowery/ecom-product-details.webp", width: 750, height: 1624, group: "Shop", label: "Product details" },
    { src: "/assets/images/flowery/ecom-best-sellers.webp", width: 750, height: 1624, group: "Shop", label: "Best sellers" },
    { src: "/assets/images/flowery/ecom-occasion.webp", width: 750, height: 1624, group: "Shop", label: "Occasion" },
    { src: "/assets/images/flowery/ecom-cart.webp", width: 750, height: 1812, group: "Cart & orders", label: "Cart" },
    { src: "/assets/images/flowery/ecom-saved-addresses.webp", width: 750, height: 1624, group: "Cart & orders", label: "Saved addresses" },
    { src: "/assets/images/flowery/ecom-add-address.webp", width: 750, height: 1624, group: "Cart & orders", label: "Add address" },
    { src: "/assets/images/flowery/ecom-shipping-details.webp", width: 750, height: 1734, group: "Cart & orders", label: "Shipping details" },
    { src: "/assets/images/flowery/ecom-payment.webp", width: 750, height: 1624, group: "Cart & orders", label: "Payment" },
    { src: "/assets/images/flowery/ecom-order-placed.webp", width: 750, height: 1624, group: "Cart & orders", label: "Order placed" },
    { src: "/assets/images/flowery/ecom-track-order.webp", width: 750, height: 1624, group: "Cart & orders", label: "Track order" },
    { src: "/assets/images/flowery/ecom-orders.webp", width: 750, height: 1624, group: "Cart & orders", label: "My orders" },
    { src: "/assets/images/flowery/ecom-login.webp", width: 750, height: 1624, group: "Account", label: "Login" },
    { src: "/assets/images/flowery/ecom-create-account.webp", width: 750, height: 1624, group: "Account", label: "Create account" },
    { src: "/assets/images/flowery/ecom-notifications.webp", width: 750, height: 1624, group: "Account", label: "Notifications" },
    { src: "/assets/images/flowery/ecom-profile.webp", width: 750, height: 1624, group: "Account", label: "Profile" },
    { src: "/assets/images/flowery/ecom-edit-profile.webp", width: 750, height: 1624, group: "Account", label: "Edit profile" },
  ];

  static floweryDriverScreenshots: AppShot[] = [
    { src: "/assets/images/flowery/driver-welcome.webp", width: 750, height: 1624, group: "Onboarding", label: "Rider welcome" },
    { src: "/assets/images/flowery/driver-apply.webp", width: 750, height: 2480, group: "Onboarding", label: "Apply to ride" },
    { src: "/assets/images/flowery/driver-application-submitted.webp", width: 750, height: 1624, group: "Onboarding", label: "Application submitted" },
    { src: "/assets/images/flowery/driver-login.webp", width: 750, height: 1624, group: "Onboarding", label: "Login" },
    { src: "/assets/images/flowery/driver-my-orders.webp", width: 750, height: 3236, group: "Delivery", label: "My orders" },
    { src: "/assets/images/flowery/driver-completed-order.webp", width: 750, height: 1654, group: "Delivery", label: "Completed order" },
    { src: "/assets/images/flowery/driver-order-queue.webp", width: 750, height: 2406, group: "Delivery", label: "Order queue" },
    { src: "/assets/images/flowery/driver-order-details.webp", width: 750, height: 1908, group: "Delivery", label: "Order details" },
    { src: "/assets/images/flowery/driver-accepted.webp", width: 750, height: 1624, group: "Delivery", label: "Accepted · head to pickup" },
    { src: "/assets/images/flowery/driver-picked-up.webp", width: 750, height: 1624, group: "Delivery", label: "Picked up · start delivery" },
    { src: "/assets/images/flowery/driver-out-for-delivery.webp", width: 750, height: 1624, group: "Delivery", label: "Out for delivery" },
    { src: "/assets/images/flowery/driver-delivered.webp", width: 750, height: 1624, group: "Delivery", label: "Delivered" },
    { src: "/assets/images/flowery/driver-delivery-complete.webp", width: 750, height: 1624, group: "Delivery", label: "Delivery complete" },
    { src: "/assets/images/flowery/driver-profile.webp", width: 750, height: 1624, group: "Profile", label: "Profile" },
    { src: "/assets/images/flowery/driver-edit-profile.webp", width: 750, height: 1624, group: "Profile", label: "Edit profile" },
    { src: "/assets/images/flowery/driver-edit-vehicle.webp", width: 750, height: 1624, group: "Profile", label: "Edit vehicle" },
    { src: "/assets/images/flowery/driver-logout.webp", width: 750, height: 1624, group: "Profile", label: "Logout" },
  ];

  static quizAppScreenshots: AppShot[] = Array.from({ length: 21 }, (_, index) => ({
    src: `/assets/images/quiz_app/IMG-20250601-WA${String(34 + index).padStart(4, "0")}.jpg`,
    width: 540,
    height: 1170,
  }));
}
