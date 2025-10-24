"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Heart, Flame, Leaf, Users, Star, MessageSquare, Mail } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Bella's Pizzeria"
          button={{
            text: "Order Now",
            href: "https://delivery.example.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Authentic Italian Pizza"
          description="Experience the taste of Italy with our wood-fired pizzas made from traditional family recipes passed down through generations"
          tag="Since 1952"
          tagIcon={Award}
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Order Online", href: "https://delivery.example.com" }
          ]}
          imageSrc="https://images.pexels.com/photos/5953495/pexels-photo-5953495.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Fresh wood-fired pizza"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Story"
          description="Three generations of pizza makers bringing authentic Italian flavors to your table with traditional methods and the finest ingredients"
          tag="Family Tradition"
          tagIcon={Heart}
          bulletPoints={[
            {
              title: "Wood-Fired Oven",
              description: "Authentic brick oven imported from Naples for perfect crust every time",
              icon: Flame
            },
            {
              title: "Fresh Ingredients",
              description: "San Marzano tomatoes, buffalo mozzarella, and herbs sourced directly from Italy",
              icon: Leaf
            },
            {
              title: "Family Recipes",
              description: "Traditional methods passed down through three generations of pizza masters",
              icon: Users
            }
          ]}
          imageSrc="https://images.pexels.com/photos/5907869/pexels-photo-5907869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Chef making pizza dough"
          imagePosition="left"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardThree
          title="Our Signature Pizzas"
          description="Handcrafted pizzas made with the finest Italian ingredients and baked to perfection in our wood-fired oven"
          tag="Chef's Favorites"
          tagIcon={Star}
          products={[
            {
              id: "1",
              name: "Margherita Classica",
              price: "$18.50",
              imageSrc: "https://images.pexels.com/photos/8471703/pexels-photo-8471703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Margherita pizza with fresh basil",
              initialQuantity: 1
            },
            {
              id: "2",
              name: "Pepperoni Supreme",
              price: "$22.00",
              imageSrc: "https://images.pexels.com/photos/1878346/pexels-photo-1878346.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Pepperoni pizza with melted cheese",
              initialQuantity: 1
            },
            {
              id: "3",
              name: "Garden Veggie",
              price: "$20.50",
              imageSrc: "https://images.pexels.com/photos/56014/pizza-pizza-service-italian-eat-56014.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Vegetarian pizza with fresh vegetables",
              initialQuantity: 1
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Don't just take our word for it - hear from pizza lovers who've experienced the authentic taste of Italy"
          tag="Reviews"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Sarah Milano",
              role: "Food Blogger",
              company: "Taste of the City",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3811663/pexels-photo-3811663.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Happy customer Sarah Milano"
            },
            {
              id: "2",
              name: "Marco Rodriguez",
              role: "Restaurant Owner",
              company: "Fine Dining Weekly",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5638675/pexels-photo-5638675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Customer Marco Rodriguez"
            },
            {
              id: "3",
              name: "Elena Thompson",
              role: "Food Critic",
              company: "City Food Guide",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5779751/pexels-photo-5779751.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Food critic Elena Thompson"
            },
            {
              id: "4",
              name: "Antonio Costa",
              role: "Local Resident",
              company: "Downtown Community",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6173997/pexels-photo-6173997.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Regular customer Antonio Costa"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our pizzeria, from ingredients to delivery"
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "What makes your pizza authentic Italian?",
              content: "We use traditional Neapolitan methods with San Marzano tomatoes, buffalo mozzarella, and our wood-fired brick oven imported from Naples. Our dough is made fresh daily using a 72-hour fermentation process."
            },
            {
              id: "2",
              title: "Do you offer gluten-free options?",
              content: "Yes! We have gluten-free pizza crusts available for all our pizzas. Please let us know when ordering so we can take extra care to avoid cross-contamination."
            },
            {
              id: "3",
              title: "How long does delivery take?",
              content: "Delivery typically takes 25-35 minutes within our delivery area. We'll provide you with an estimated time when you place your order online or by phone."
            },
            {
              id: "4",
              title: "Can I make reservations for large groups?",
              content: "Absolutely! We recommend calling ahead for groups of 8 or more. We can accommodate up to 40 people and offer special group menus for parties and events."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          title="Join Our Pizza Lovers Club"
          description="Get exclusive offers, new menu updates, and special event invitations delivered straight to your inbox"
          tagIcon={Mail}
          inputPlaceholder="Enter your email address"
          buttonText="Join Now"
          termsText="By joining, you agree to receive promotional emails. You can unsubscribe at any time."
          imageSrc="https://images.pexels.com/photos/4551154/pexels-photo-4551154.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Cozy restaurant interior"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Bella's Pizzeria"
          columns={[
            {
              items: [
                { label: "Menu", href: "menu" },
                { label: "About Us", href: "about" },
                { label: "Location", href: "contact" }
              ]
            },
            {
              items: [
                { label: "Order Online", href: "https://delivery.example.com" },
                { label: "Catering", href: "https://catering.example.com" },
                { label: "Gift Cards", href: "https://giftcards.example.com" }
              ]
            },
            {
              items: [
                { label: "Reviews", href: "testimonials" },
                { label: "FAQ", href: "faq" },
                { label: "Contact", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}