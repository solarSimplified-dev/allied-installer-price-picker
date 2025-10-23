import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InputsTab from './InputsTab';
import CurrentTab from './CurrentTab';
import ProjectionTab from './ProjectionTab';
import { componentStyles, colors } from '../../config/theme';

export default function CashFlowSimulator() {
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
          Cash Flow Simulator
        </motion.h1>

        <Tabs defaultValue="inputs" className="w-full">
          <TabsList
            className="grid w-full grid-cols-3 mb-4"
            style={componentStyles.tabBackground}
          >
            <TabsTrigger value="inputs" style={componentStyles.heading}>
              Inputs
            </TabsTrigger>
            <TabsTrigger value="current" style={componentStyles.heading}>
              Current State
            </TabsTrigger>
            <TabsTrigger value="projection" style={componentStyles.heading}>
              12-Month Projection
            </TabsTrigger>
          </TabsList>

          <TabsContent value="inputs">
            <InputsTab />
          </TabsContent>

          <TabsContent value="current">
            <CurrentTab />
          </TabsContent>

          <TabsContent value="projection">
            <ProjectionTab />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
