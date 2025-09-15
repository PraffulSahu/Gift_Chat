// components/ChatWithSidebar.jsx
"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import {
  Send,
  User,
  Bot,
  MoreVertical,
  Paperclip,
  Smile,
  Plus,
  Search,
  MessageSquare,
  Trash2,
  Edit3,
  Sun,
  Moon,
  Star,
  ExternalLink,
  ShoppingCart,
  Smartphone,
  Monitor,
  Headphones,
  Battery,
  Keyboard,
  Mouse,
  Gamepad2,
  Watch,
  Settings,
  Bell,
  LogOut,
  ChevronDown,
  Gift,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import useWebSocket from "react-use-websocket";
import GiftFinderChatInput from "./inputBar";
import DashboardNavbar from "./dashboard";
import SenderChat from "./SenderChat";
import UserChat from "./UserChat";

export default function ChatWithSidebar() {
  // Single Chat State
  const [sampleProductData, setSampleProductData] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const sampleProduct = {
    data: {
      products: [
        {
          productName: "iPhone 15 Pro",
          imageUrl:
            "data:image/jpeg;base64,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",
          price: "$1199.99",
          productUrl: "https://www.apple.com/iphone-15-pro/",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
          features: [
            "A17 Pro chip with 6-core GPU",
            "Pro camera system",
            "Titanium design",
            "Action Button",
          ],
        },
        {
          productName: "iPhone 15 Pro",
          imageUrl:
            "data:image/jpeg;base64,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",
          price: "$1199.99",
          productUrl: "https://www.apple.com/iphone-15-pro/",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
          features: [
            "A17 Pro chip with 6-core GPU",
            "Pro camera system",
            "Titanium design",
            "Action Button",
          ],
        },
        {
          productName: "iPhone 15 Pro",
          imageUrl:
            "data:image/jpeg;base64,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",
          price: "$1199.99",
          productUrl: "https://www.apple.com/iphone-15-pro/",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
          features: [
            "A17 Pro chip with 6-core GPU",
            "Pro camera system",
            "Titanium design",
            "Action Button",
          ],
        },
        {
          productName: "iPhone 15 Pro",
          imageUrl:
            "data:image/jpeg;base64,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",
          price: "$1199.99",
          productUrl: "https://www.apple.com/iphone-15-pro/",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
          features: [
            "A17 Pro chip with 6-core GPU",
            "Pro camera system",
            "Titanium design",
            "Action Button",
          ],
        },
        {
          productName: "iPhone 15 Pro",
          imageUrl:
            "data:image/jpeg;base64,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",
          price: "$1199.99",
          productUrl: "https://www.apple.com/iphone-15-pro/",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
          features: [
            "A17 Pro chip with 6-core GPU",
            "Pro camera system",
            "Titanium design",
            "Action Button",
          ],
        },
      ],
    },
  };

  // --- WebSocket Setup ---
  // Generate unique session/user IDs for each chat session
  const sessionID = useMemo(() => uuidv4(), []);
  const userID = useMemo(() => uuidv4(), []);
  const agentId = "365588e0-1110-4831-b16d-5d51958c35df"; // Use your agentId or prop
  const server_url = "https://agentx-prod.nurixlabs.tech";
  const ws_url = `ws${server_url.slice(4)}`;
  const WS_URL = `${ws_url}/chat-websocket/${agentId}/${sessionID}?userId=${userID}`;

  // Connect to WebSocket
  const { sendJsonMessage, lastJsonMessage } = useWebSocket(WS_URL);

  // Helper to extract JSON from AI response
  function extractJsonObjectFromString(input) {
    // Try PRODUCT_DATA_JSON code block first
    const marker = "PRODUCT_DATA_JSON";
    const markerIdx = input.indexOf(marker);
    if (markerIdx !== -1) {
      const codeBlockStart = input.indexOf("```json", markerIdx);
      if (codeBlockStart !== -1) {
        const jsonStart = input.indexOf("{", codeBlockStart);
        const codeBlockEnd = input.indexOf("```", jsonStart);
        if (jsonStart !== -1 && codeBlockEnd !== -1) {
          const jsonString = input.slice(jsonStart, codeBlockEnd);
          let json = null;
          try {
            json = JSON.parse(jsonString);
          } catch (e) {}
          const text = (
            input.slice(0, markerIdx) + input.slice(codeBlockEnd + 3)
          )
            .replace(/\s+/g, " ")
            .trim();
          return { json, text };
        }
      }
    }

    // Try parsedData marker with direct JSON
    const parsedDataIdx = input.indexOf("parsedData");
    if (parsedDataIdx !== -1) {
      const braceIdx = input.indexOf("{", parsedDataIdx);
      if (braceIdx !== -1) {
        let openBraces = 0;
        let endIdx = -1;
        for (let i = braceIdx; i < input.length; i++) {
          if (input[i] === "{") openBraces++;
          if (input[i] === "}") openBraces--;
          if (openBraces === 0) {
            endIdx = i;
            break;
          }
        }
        if (endIdx !== -1) {
          const jsonString = input.slice(braceIdx, endIdx + 1);
          let json = null;
          try {
            json = JSON.parse(jsonString);
          } catch (e) {}
          const text = (input.slice(0, parsedDataIdx) + input.slice(endIdx + 1))
            .replace(/\s+/g, " ")
            .trim();
          return { json, text };
        }
      }
    }

    // Fallback: no JSON found
    return { json: null, text: input };
  }

  const handleQuickAdd = (text) => {
    setInputText(text);
    setTimeout(() => {
      // Simulate form submission
      handleSendMessage({ preventDefault: () => {} });
    }, 0);
  };

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  //   const ProductCard = ({ product, isDarkMode }) => {
  //   return (
  //     <div
  //       className={`w-[250px] h-[320px] rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.02] flex flex-col ${
  //         isDarkMode ? "bg-gray-800" : "bg-white"
  //       }`}
  //       style={{
  //         boxShadow: "none",
  //         border: "none"
  //       }}
  //     >
  //       {/* Product Image Container - Takes up more space */}
  //       <div className={`relative px-2 flex-1 ${isDarkMode ? 'bg-white' : 'bg-white'}`} style={{marginTop: '-26px', borderRadius: '24px', overflow: 'hidden'}} >
  //         <div className="w-full h-full flex items-center justify-center">
  //           <img
  //             src={product.imageUrl || "/placeholder-image.jpg"}
  //             alt={product.productName || "Product"}
  //             className="w-full h-full object-contain transition-transform duration-300 hover:scale-102"
  //             style={{width: '100%', height: '100%', borderRadius: '24px'}}
  //             onError={(e) => {
  //               e.target.src =
  //                 "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik02MCA2MEgxNDBWMTQwSDYwVjYwWiIgZmlsbD0iI0Q1RDlERCIvPgo8L3N2Zz4K";
  //             }}
  //           />
  //         </div>
  //         {/* Flipkart-style badge */}

  //       </div>
  //       {/* Product Info - Takes up remaining space */}
  //       <div className="p-4 flex flex-col justify-between" style={{marginTop: '-16px', minHeight: '120px', border: 'none', boxShadow: 'none' }}>
  //         <div className="mb-3">
  //           <h3
  //             className={`font-semibold text-sm mb-2 leading-tight ${
  //               isDarkMode ? "text-white" : "text-gray-900"
  //             }`}
  //           >
  //             {product.productName}
  //           </h3>
  //           <p
  //             className={`text-xs leading-relaxed ${
  //               isDarkMode ? "text-gray-300" : "text-gray-600"
  //             }`}
  //           >
  //             {product.features && product.features.length > 0
  //               ? product.features.join(' • ')
  //               : "Premium quality product with exceptional features."}
  //           </p>
  //         </div>
  //         {/* Price and Button Row */}
  //         <div className="flex items-center justify-between mt-auto">
  //           <div className="flex flex-col">
  //             <span
  //               className={`font-bold text-lg ${
  //                 isDarkMode ? "text-white" : "text-gray-900"
  //               }`}
  //             >
  //               {product.price || "N/A"}
  //             </span>
  //           </div>
  //           <a
  //             href={product.productUrl || "#"}
  //             target="_blank"
  //             rel="noopener noreferrer"
  //             className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-medium text-xs transition-all duration-200 hover:scale-105"
  //           >
  //             BUY NOW
  //           </a>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };

  const ProductCard = ({ product, isDarkMode }) => {
    return (
      <div className="max-w-[250px] h-[310px] rounded-2xl border border-gray-200 bg-white pt-2 pl-2 pr-2 pb-4 shadow hover:shadow-lg transition">
        <div className="flex justify-center">
          <img
            src={product.imageUrl || "/placeholder-image.jpg"}
            alt={product.productName || "Product"}
            width={250}
            height={250}
            className="rounded-lg object-contain"
          />
        </div>

        <h3 className="mt-3 text-lg font-semibold text-gray-800">
          {product.productName}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-3">
          {product.description || "No description available."}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            {product.price || "N/A"}
          </span>
          <button className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-2 text-sm font-medium text-white shadow hover:from-blue-600 hover:to-indigo-600 focus:outline-none">
            BUY NOW
          </button>
        </div>
      </div>
    );
  };

  // Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => {
      const updated = [...prev, userMessage];
      // Scroll to bottom after user message
      setTimeout(() => {
        const messagesContainer = document.querySelector(".overflow-y-auto");
        if (messagesContainer) {
          messagesContainer.scrollTo({
            top: messagesContainer.scrollHeight,
            behavior: "smooth",
          });
        }
      }, 0);
      return updated;
    });
    setInputText("");
    setIsTyping(true);
    // Send to AI backend
    const request = {
      interaction_type: "response_required",
      transcript: [{ content: inputText, role: "user" }],
    };
    sendJsonMessage(request);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  // Listen for AI responses from WebSocket
  useEffect(() => {
    if (lastJsonMessage !== null) {
      let { content, response_type } = lastJsonMessage;
      let { json: parsedObj, text: updatedContent } =
        extractJsonObjectFromString(content);
      // Append AI message
      if (response_type === "response") {
        const newMessage = {
          id: Date.now().toString(),
          text: updatedContent,
          sender: "bot",
          timestamp: new Date(),
          data: parsedObj,
        };
        setMessages((prev) => [...prev, newMessage]);

        // Robust scroll-to-bottom with multiple attempts
        const scrollAttempts = [0, 100, 300, 600]; // Try immediately and after various delays
        scrollAttempts.forEach((delay) => {
          const timeoutId = setTimeout(() => {
            const messagesContainer =
              document.querySelector(".overflow-y-auto");
            if (messagesContainer) {
              messagesContainer.scrollTo({
                top: messagesContainer.scrollHeight,
                behavior: "smooth",
              });
            }
          }, delay);
          // Clean up timeouts on unmount or next message
          return () => clearTimeout(timeoutId);
        });
      }
      setIsTyping(false);
    }
  }, [lastJsonMessage]);

  const formatTime = (timestamp) => {
    const now = new Date();
    const messageDate = new Date(timestamp);
    const diffInHours = (now - messageDate) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return "now";
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return "yesterday";
    } else {
      return `${Math.floor(diffInHours / 24)}d ago`;
    }
  };

  const formatMessageTime = (date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Categories data for the sidebar
  const categories = [
    { name: "Mobiles & Computers", icon: Smartphone },
    { name: "TV, & Electronic", icon: Monitor },
    { name: "Men's Fashion", icon: User },
    { name: "Women's Fashion", icon: User },
    { name: "Home Kitchen Pets", icon: MessageSquare },
    { name: "Beauty & Health", icon: Star },
    { name: "Toys/Kid's Fashion", icon: Gamepad2 },
    { name: "Car MotorBikes", icon: Settings },
  ];

  const suggestions = [
    { name: "Latest Smartphones", icon: Smartphone },
    { name: "Keyboards & Mice", icon: Keyboard },
    { name: "Wireless Earbuds", icon: Headphones },
    { name: "Power Banks", icon: Battery },
    { name: "Monitors & Screens", icon: Monitor },
    { name: "Smartwatches & Wearables", icon: Watch },
    { name: "Gaming Accessories", icon: Gamepad2 },
  ];

  return (
    <div
      className={`flex overflow-y-hidden flex-col h-screen max-h-screen transition-colors duration-300 bg-white`}
    >
      {/* MAIN CONTENT: Sidebar + Chat Area */}
      <div className="flex flex-1 min-h-0 bg-transparent">
        {/* SIDEBAR - 25% (updated design) */}
        <div
          className={`w-1/6 flex flex-col transition-all bg-transparent duration-300 `}
        >
          {/* Nurix Logo and Brand */}
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  <img src="https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvdXBsb2FkZWQvaW1nXzMxRUVkZEUwT3RYN2s3WFdkejlBQmVLT2pvayJ9?width=160" />
                </span>
              </div>
              <span
                className={`text-lg font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-800"
                }`}
              >
                Nurix
              </span>
            </div>
          </div>

          {/* Shop by Categories */}
          <div className="px-6 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span
                className={`text-sm font-medium ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Shop by Categories
              </span>
              <ChevronDown
                className={`w-4 h-4 ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              />
            </div>
            <div className="space-y-1">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                const isSelected = index === selectedCategory;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedCategory(index)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200
                      ${
                        isSelected
                          ? isDarkMode
                            ? "bg-white shadow-lg scale-[1.04] text-gray-900"
                            : "bg-white shadow-lg border border-gray-200 scale-[1.05] text-gray-900"
                          : isDarkMode
                          ? "text-gray-300 hover:bg-gray-800"
                          : "text-gray-700 hover:bg-gray-50"
                      }
                    `}
                    style={
                      isSelected
                        ? {
                            boxShadow:
                              "0 8px 24px 0 rgba(59,130,246,0.10), 0 1.5px 6px 0 rgba(59,130,246,0.10)",
                            background: "white",
                            position: "relative",
                            zIndex: 2,
                          }
                        : {}
                    }
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="text-sm">{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Divider */}

          {/* Support Section - moved to bottom */}
          <div className="px-6 mt-auto">
            {/* Support label row with ChevronDown aligned right */}
            <div
              className="mb-3 flex items-center justify-between"
              style={{ paddingLeft: "16px", paddingRight: "8px" }}
            >
              <span
                className={`text-sm font-medium ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Support
              </span>
              <ChevronDown
                className={`w-4 h-4 ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              />
            </div>
            {/* White box for support actions */}
            <div
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 flex flex-col gap-2"
              style={{ marginBottom: "16px" }}
            >
              <button
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-md text-left transition-colors ${
                  isDarkMode
                    ? "text-gray-300 hover:bg-gray-800"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="text-sm">Notifications</span>
              </button>
              <button
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-md text-left transition-colors ${
                  isDarkMode
                    ? "text-gray-300 hover:bg-gray-800"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Settings className="w-4 h-4" />
                <span className="text-sm">Settings</span>
              </button>
              <button
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-md text-left transition-colors ${
                  isDarkMode
                    ? "text-gray-300 hover:bg-gray-800"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Log out</span>
              </button>
            </div>
          </div>
          {/* User Profile at bottom */}
          <div className="p-6 overflow-y-hidden">
            <div
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                isDarkMode ? "bg-gray-800" : "bg-blue-50"
              }`}
              style={{
                boxShadow: isDarkMode
                  ? "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.1)"
                  : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.05)",
              }}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">RS</span>
              </div>
              <div className="flex-1">
                <div
                  className={`text-sm font-medium ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Rahul Sharma
                </div>
                <div
                  className={`text-xs ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Student
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CHAT AREA - 75% */}
        <div
          className={`w-5/6 flex flex-col transition-colors duration-300 ${
            isDarkMode ? "bg-white-900" : "bg-white-900"
          }`}
        >
          {/* Messages Container */}
          <div className="flex-1 bg-white overflow-y-auto p-4 relative">
            {/* 3D Chat Container */}
            <div
              className="h-full rounded-2xl transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #e0f2fe 0%, #d1fae5 100%)",
              }}
            >
              <DashboardNavbar />
              <div className="h-[78%] overflow-y-auto p-6 rounded-2xl ">
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 relative ${
                        isDarkMode ? "bg-gray-800" : "bg-white"
                      }`}
                      style={{
                        background: isDarkMode
                          ? "radial-gradient(circle, rgba(55, 65, 81, 1) 0%, rgba(31, 41, 55, 1) 100%)"
                          : "radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(248, 250, 252, 1) 100%)",
                        boxShadow: isDarkMode
                          ? "0 0 0 8px rgba(55, 65, 81, 0.1), 0 0 0 16px rgba(55, 65, 81, 0.05), 0 20px 25px -5px rgba(0, 0, 0, 0.3)"
                          : "0 0 0 8px rgba(59, 130, 246, 0.08), 0 0 0 16px rgba(59, 130, 246, 0.04), 0 20px 25px -5px rgba(59, 130, 246, 0.1), 0 10px 10px -5px rgba(59, 130, 246, 0.04)",
                      }}
                    >
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center relative z-10">
                        <span className="text-white font-bold text-xl">
                          <img src="https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvdXBsb2FkZWQvaW1nXzMxRUVkZEUwT3RYN2s3WFdkejlBQmVLT2pvayJ9?width=160" />
                        </span>
                      </div>
                    </div>
                    <h1
                      className={`text-3xl font-bold mb-2 ${
                        isDarkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Good Afternoon, Rahul
                    </h1>
                    <p
                      className={`text-lg mb-8 ${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      How can <span className="text-blue-600">I help you</span>{" "}
                      today?
                    </p>

                    {/* Suggestion Pills */}
                    <div className="grid grid-cols-2 gap-4 max-w-2xl">
                      {suggestions.slice(0, 4).map((suggestion, index) => {
                        const IconComponent = suggestion.icon;
                        return (
                          <button
                            key={index}
                            onClick={() =>
                              setInputText(
                                `Find me ${suggestion.name.toLowerCase()}`
                              )
                            }
                            className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all duration-200 hover:scale-105 ${
                              isDarkMode
                                ? "bg-gray-800 text-white hover:bg-gray-700"
                                : "bg-white text-gray-900 hover:bg-gray-50"
                            }`}
                            style={{
                              boxShadow: isDarkMode
                                ? "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.1)"
                                : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.05)",
                            }}
                          >
                            <IconComponent className="w-5 h-5 text-blue-600" />
                            <span className="text-sm font-medium">
                              {suggestion.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* User messages */}
                {messages.map((message) => {
                  const isBot = message.sender !== "user";
                  return (
                    <div key={message.id}>
                      {message.sender === "user" ? (
                        /* User message - right aligned */
                        <div className="mr-[200px]">
                          <UserChat text={message.text} timestamp={formatMessageTime(message.timestamp)} />
                        </div>
                      ) : (
                        /* Bot message - left aligned */
                        <div className="ml-[200px]">
                          <SenderChat
                            text={message.text}
                            timestamp={formatMessageTime(message.timestamp)}
                          />
                          {/* <div className="flex w-[80%] items-start gap-4 mb-4">
                            <div
                              className={`flex-1 p-6 rounded-2xl rounded-tl-md transition-all duration-200 ${
                                isDarkMode
                                  ? "bg-gray-800 text-gray-100"
                                  : "bg-white text-gray-900"
                              }`}
                              style={{
                                boxShadow: isDarkMode
                                  ? "0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.1)"
                                  : "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                              }}
                            >
                              <p className="text-sm leading-relaxed">
                                {message.text}
                              </p>
                              <p
                                className={`text-xs mt-3 ${
                                  isDarkMode ? "text-gray-500" : "text-gray-400"
                                }`}
                              >
                                {formatMessageTime(message.timestamp)}
                              </p>
                            </div>
                          </div> */}

                          {/* Product cards below bot messages */}
                          {message.data &&
                            Array.isArray(message.data.data.products) && (
                              <div className="ml-3">
                                <div
                                  className="flex overflow-x-auto scrollbar-hide gap-6 pb-4"
                                  style={{
                                    scrollbarWidth: "none",
                                    msOverflowStyle: "none",
                                  }}
                                >
                                  {message.data.data.products.map(
                                    (product, idx) => (
                                      <div key={idx} className="flex-shrink-0">
                                        <ProductCard
                                          product={product}
                                          isDarkMode={isDarkMode}
                                        />
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                        </div>
                      )}
                    </div>
                  );
                })}
                {/* Message Input Area - Inside the 3D panel */}
                {/* <div className={`absolute p-6 border-t rounded-b-2xl ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <form onSubmit={handleSendMessage} className="flex items-center justify-center gap-4">
                  <div className="w-full max-w-2xl relative">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={handleKeyPress}
                      className={`w-full pl-6 pr-16 py-3 rounded-xl border-0 outline-none transition-all duration-200 ${
                        isDarkMode 
                          ? 'bg-gray-700 text-white placeholder-gray-400' 
                          : 'bg-gray-50 text-gray-900 placeholder-gray-500'
                      }`}
                      style={{
                        boxShadow: isDarkMode 
                          ? 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)' 
                          : 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)'
                      }}
                      placeholder="Who are you looking to find a gift for today?"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button
                        type="button"
                        className={`p-1.5 rounded-lg transition-colors ${
                          isDarkMode 
                            ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-600' 
                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center text-white font-medium transition-all duration-200 hover:scale-105 text-sm flex-shrink-0"
                    style={{
                      boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3), 0 2px 4px -1px rgba(59, 130, 246, 0.1)'
                    }}
                  >
                    Start Gifting
                  </button>
                </form>
              </div> */}
                <div>
                  <GiftFinderChatInput
                    inputText={inputText}
                    setInputText={setInputText}
                    handleSendMessage={handleSendMessage}
                    handleKeyPress={handleKeyPress}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
