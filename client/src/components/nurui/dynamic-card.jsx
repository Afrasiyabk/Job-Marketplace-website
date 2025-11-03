"use client";
import React, { useEffect, useRef } from "react";
import { MapPin, Briefcase, Clock, DollarSign, Pencil, Trash2 } from "lucide-react";
import "./styles/dynamic-card.css";
import { Link } from "react-router-dom";

const DynamicCard = ({ job , onDelete }) => {
  const topRef = useRef(null);
  const rightRef = useRef(null);
  const bottomRef = useRef(null);
  const leftRef = useRef(null);

  // 🔄 Animated border
  useEffect(() => {
    const animateBorder = () => {
      const now = Date.now() / 1000;
      const speed = 0.5;
      const topX = Math.sin(now * speed) * 100;
      const rightY = Math.cos(now * speed) * 100;
      const bottomX = Math.sin(now * speed + Math.PI) * 100;
      const leftY = Math.cos(now * speed + Math.PI) * 100;
      if (topRef.current)
        topRef.current.style.transform = `translateX(${topX}%)`;
      if (rightRef.current)
        rightRef.current.style.transform = `translateY(${rightY}%)`;
      if (bottomRef.current)
        bottomRef.current.style.transform = `translateX(${bottomX}%)`;
      if (leftRef.current)
        leftRef.current.style.transform = `translateY(${leftY}%)`;
      requestAnimationFrame(animateBorder);
    };
    const animationId = requestAnimationFrame(animateBorder);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="relative w-full bg-white/5 backdrop-blur-md border border-gray-800 rounded-2xl p-6 overflow-hidden shadow-2xl hover:shadow-amber-400/20 transition-all">

      {/* Animated borders */}
      <div className="absolute top-0 left-0 w-full h-0.5 overflow-hidden">
        <div
          ref={topRef}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
        />
      </div>
      <div className="absolute top-0 right-0 w-0.5 h-full overflow-hidden">
        <div
          ref={rightRef}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-purple-500/50 to-transparent"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-full h-0.5 overflow-hidden">
        <div
          ref={bottomRef}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
        />
      </div>
      <div className="absolute top-0 left-0 w-0.5 h-full overflow-hidden">
        <div
          ref={leftRef}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-purple-500/50 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-2xl font-bold text-white mb-1">
          {job?.title || "Untitled Job"}
        </h2>
        <p className="text-gray-400 text-sm mb-4">
          {job?.company?.name || "Unknown Company"}
        </p>

        <div className="space-y-2 text-gray-300 text-sm mb-4">
          <p className="flex items-center gap-2">
            <MapPin size={16} className="text-amber-400" /> 
            <span className="text-white font-medium">Location:</span> {job?.location || "Not specified"}
          </p>
          <p className="flex items-center gap-2">
            <Clock size={16} className="text-amber-400" /> 
            <span className="text-white font-medium">Type:</span> {job?.jobType || "Full Time"}
          </p>
          <p className="flex items-center gap-2">
            <Briefcase size={16} className="text-amber-400" /> 
            <span className="text-white font-medium">Experience:</span> {job?.experienceLevel || "Any"}
          </p>
          <p className="flex items-center gap-2">
            <DollarSign size={16} className="text-amber-400" /> 
            <span className="text-white font-medium">Salary:</span> {job?.salary || "Negotiable"}
          </p>
        </div>

        <p className="text-gray-400 text-sm line-clamp-2 mb-5">
          {job?.description || "No description available."}
        </p>

      <div className="flex justify-end gap-3">
        <Link to={`/edit-card/${job._id}`} >
        <button
          className="flex items-center gap-1 px-3 py-2 rounded-md bg-blue-500 hover:bg-blue-600 transition"
          >
          <Pencil size={16} /> Edit
        </button>
          </Link>
        <button
          onClick={()=>{onDelete(job._id)}}
          className="flex items-center gap-1 px-3 py-2 rounded-md bg-red-500 hover:bg-red-600 transition"
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>
      </div>
    </div>
  );
};

export default DynamicCard;
