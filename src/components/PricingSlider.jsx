import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useAppContext } from '../context/AppContext';
import { componentStyles, colors, sliderTheme } from '../config/theme';

export default function PricingSlider() {
  const { sliderVal, monthlyDisplay, perSaleDisplay, updateState } = useAppContext();

  return (
    <Card
      className="w-full p-4 shadow-lg rounded-2xl"
      style={componentStyles.card}
    >
      <CardContent>
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-bold mb-4"
          style={componentStyles.heading}
        >
          Pick Your Price
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="mb-2 text-sm" style={componentStyles.text}>
            Move the slider to adjust your Subscription and Acquisition Cost.
          </p>
          <Slider
            className="my-4"
            style={sliderTheme}
            value={[sliderVal]}
            max={100}
            step={1}
            onValueChange={(val) => updateState('sliderVal', val[0])}
          />
          <div className="flex justify-between items-center">
            <div className="text-left">
              <p className="text-sm" style={componentStyles.mutedText}>
                Subscription
              </p>
              <p className="text-xl font-semibold" style={componentStyles.heading}>
                ${monthlyDisplay.toLocaleString()}/month
              </p>
            </div>
            <div className="text-left">
              <p className="text-sm" style={componentStyles.mutedText}>
                Acquisition Cost
              </p>
              <p className="text-xl font-semibold" style={componentStyles.heading}>
                ${perSaleDisplay.toLocaleString()}/sale
              </p>
            </div>
          </div>
        </motion.div>
      </CardContent>
    </Card>
  );
}
