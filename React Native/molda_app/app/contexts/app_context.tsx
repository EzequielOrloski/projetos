import { db } from '../services/firebaseConfig';
import { ColorMaterial, PrintMaterial } from '../types';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import React, { createContext, useState, useEffect, useContext } from 'react';

const COLORS: ColorMaterial[] = [
  { name: 'Preto Matte', color: '#212121' },
  { name: 'Branco Neve', color: '#1976D2' },
  { name: 'Azul Royal', color: '#D32F2F' },
  { name: 'Verde Neon', color: '#76FF03' },
  { name: 'Cinza Espacial', color: '#757575' },
];

const MATERIALS: PrintMaterial[] = [
  {
    name: 'PLA',
    description: 'Biodegradável, fácil de imprimir e ótimo acabamento.',
    icon: 'cog-outline',
    priceMultiplier: 1.0,
    colors: COLORS,
  },
  {
    name: 'PETG',
    description: 'Resistente e durável. Ideal para peças mecânicas.',
    icon: 'cog-outline',
    priceMultiplier: 1.3,
    colors: COLORS,
  },
  {
    name: 'ABS',
    description: 'Alta resistência térmica. Pode ser lixado.',
    icon: 'fire',
    priceMultiplier: 1.2,
    colors: COLORS,
  },
];

interface Props {
  selectedFile: string;
  selectedColor: string;
  resistance: string;
  selectedMaterial: PrintMaterial;
  materials: PrintMaterial[];
  updateFile: (value: string) => void;
  updateColor: (value: string) => void;
  updateResistance: (value: string) => void;
  updateMaterial: (value: PrintMaterial) => void;
  calculateTotal: (value: number) => void;
}

const PrintJobContext = createContext<Props>({} as Props);

export const PrintJobProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedFile, setSelectedFile] = useState('');
  const [selectedColor, setSelectedColor] = useState('#000');
  const [resistance, setResistance] = useState('Médio');
  const [selectedMaterial, setSelectedMaterial] = useState<PrintMaterial>(MATERIALS[0]);
  const [materials, setMaterials] = useState<PrintMaterial[]>(MATERIALS);

  // useEffect(() => {
  //   if (!user) return;

  //   // Escuta pedidos em tempo real baseada no ID do usuário logado
  //   const q = query(
  //     collection(db, "orders"),
  //     where(user.isMaker ? "makerId" : "clientId", "==", user.uid)
  //   );

  //   const unsubscribe = onSnapshot(q, (snapshot) => {
  //     const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  //     setActiveOrders(orders);
  //     setLoading(false);
  //   });

  //   return () => unsubscribe();
  // }, [user]);

  const updateFile = (file: string) => setSelectedFile(file);

  const updateColor = (color: string) => setSelectedColor(color);

  const updateResistance = (value: string) => setResistance(value);

  const updateMaterial = (material: PrintMaterial) => setSelectedMaterial(material);

  const calculateTotal = (basePrice: number) => {
    return basePrice * selectedMaterial.priceMultiplier;
  };

  return (
    <PrintJobContext.Provider
      value={{
        selectedFile,
        selectedColor,
        resistance,
        selectedMaterial,
        materials: MATERIALS,
        updateFile,
        updateColor,
        updateResistance,
        updateMaterial,
        calculateTotal,
      }}>
      {children}
    </PrintJobContext.Provider>
  );
};

export const usePrintJob = () => {
  const context = useContext(PrintJobContext);
  if (!context) {
    throw new Error('usePrintJob deve ser usado dentro de um PrintJobProvider');
  }

  return context;
};