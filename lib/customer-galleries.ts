export type GalleryPhoto = {
  id: string
  url: string
  title: string
  alt: string
}

export const CUSTOMER_GALLERIES: Record<'factory' | 'lab' | 'warehouse' | 'logistics' | 'packaging', GalleryPhoto[]> = {
  "factory": [
    {
      "id": "media-src-0413",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-01.jpg",
      "title": "Extraction & Cleanroom Production Workshop 1",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 1"
    },
    {
      "id": "media-src-0414",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-02.jpg",
      "title": "Extraction & Cleanroom Production Workshop 2",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 2"
    },
    {
      "id": "media-src-0415",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-03.jpg",
      "title": "Extraction & Cleanroom Production Workshop 3",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 3"
    },
    {
      "id": "media-src-0416",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-04.jpg",
      "title": "Extraction & Cleanroom Production Workshop 4",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 4"
    },
    {
      "id": "media-src-0417",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-05.jpg",
      "title": "Extraction & Cleanroom Production Workshop 5",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 5"
    },
    {
      "id": "media-src-0418",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-06.jpg",
      "title": "Extraction & Cleanroom Production Workshop 6",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 6"
    },
    {
      "id": "media-src-0419",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-07.jpg",
      "title": "Extraction & Cleanroom Production Workshop 7",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 7"
    },
    {
      "id": "media-src-0420",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/manufacturing/nutralive-manufacturing-08.jpg",
      "title": "Extraction & Cleanroom Production Workshop 8",
      "alt": "Extraction & Cleanroom Production Workshop — Nutralive Co.,Ltd facility view 8"
    }
  ],
  "lab": [
    {
      "id": "media-src-0384-v3",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v3/qc-lab-hplc-clean.jpg",
      "title": "Analytical HPLC & GC Testing Workstation",
      "alt": "Analytical HPLC chromatography instrument and sample vials in Nutralive QC laboratory"
    },
    {
      "id": "media-src-0385-v3",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v3/qc-lab-pipette-clean.jpg",
      "title": "Botanical Extract Sample Preparation",
      "alt": "Precision pipetting and volumetric sample preparation for botanical extract assay"
    },
    {
      "id": "media-src-0386",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v2/qc-lab/nutralive-qc-lab-03.jpg",
      "title": "Analytical HPLC, GC & Microbiology QC Laboratory 3",
      "alt": "Analytical HPLC, GC & Microbiology QC Laboratory — Nutralive Co.,Ltd facility view 3"
    },
    {
      "id": "media-src-0387",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v2/qc-lab/nutralive-qc-lab-04.jpg",
      "title": "Analytical HPLC, GC & Microbiology QC Laboratory 4",
      "alt": "Analytical HPLC, GC & Microbiology QC Laboratory — Nutralive Co.,Ltd facility view 4"
    },
    {
      "id": "media-src-0388",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v2/qc-lab/nutralive-qc-lab-05.jpg",
      "title": "Analytical HPLC, GC & Microbiology QC Laboratory 5",
      "alt": "Analytical HPLC, GC & Microbiology QC Laboratory — Nutralive Co.,Ltd facility view 5"
    },
    {
      "id": "media-src-0389",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v2/qc-lab/nutralive-qc-lab-06.jpg",
      "title": "Analytical HPLC, GC & Microbiology QC Laboratory 6",
      "alt": "Analytical HPLC, GC & Microbiology QC Laboratory — Nutralive Co.,Ltd facility view 6"
    },
    {
      "id": "media-src-0390",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v2/qc-lab/nutralive-qc-lab-07.jpg",
      "title": "Analytical HPLC, GC & Microbiology QC Laboratory 7",
      "alt": "Analytical HPLC, GC & Microbiology QC Laboratory — Nutralive Co.,Ltd facility view 7"
    },
    {
      "id": "media-src-0391-v3",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v3/qc-lab-balance-clean.jpg",
      "title": "Precision Balance & UV Spectrophotometer Testing",
      "alt": "Precision analytical balance and UV spectrophotometer with botanical powder samples"
    }
  ],
  "warehouse": [
    {
      "id": "media-src-0376",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/warehouse/nutralive-warehouse-01.jpg",
      "title": "25 kg Fiber-Drum Storage & Finished Goods Warehouse 1",
      "alt": "25 kg Fiber-Drum Storage & Finished Goods Warehouse — Nutralive Co.,Ltd facility view 1"
    },
    {
      "id": "media-src-0377",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/warehouse/nutralive-warehouse-02.jpg",
      "title": "25 kg Fiber-Drum Storage & Finished Goods Warehouse 2",
      "alt": "25 kg Fiber-Drum Storage & Finished Goods Warehouse — Nutralive Co.,Ltd facility view 2"
    },
    {
      "id": "media-src-0378",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/warehouse/nutralive-warehouse-03.jpg",
      "title": "25 kg Fiber-Drum Storage & Finished Goods Warehouse 3",
      "alt": "25 kg Fiber-Drum Storage & Finished Goods Warehouse — Nutralive Co.,Ltd facility view 3"
    },
    {
      "id": "media-src-0380-v3",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v3/warehouse-drums-clean.jpg",
      "title": "Palletized 25 kg Fiber-Drum Inventory",
      "alt": "Neat rows of 25 kg fiber drums stacked on blue export pallets in Nutralive warehouse"
    },
    {
      "id": "media-src-0381",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/warehouse/nutralive-warehouse-05.jpg",
      "title": "25 kg Fiber-Drum Storage & Finished Goods Warehouse 5",
      "alt": "25 kg Fiber-Drum Storage & Finished Goods Warehouse — Nutralive Co.,Ltd facility view 5"
    }
  ],
  "logistics": [
    {
      "id": "media-src-0470",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/logistics-packaging/nutralive-logistics-packaging-01.jpg",
      "title": "Export Packing & International Freight Dispatch 1",
      "alt": "Export Packing & International Freight Dispatch — Nutralive Co.,Ltd facility view 1"
    },
    {
      "id": "media-src-0472",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/logistics-packaging/nutralive-logistics-packaging-02.jpg",
      "title": "Export Packing & International Freight Dispatch 2",
      "alt": "Export Packing & International Freight Dispatch — Nutralive Co.,Ltd facility view 2"
    },
    {
      "id": "media-src-0475",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company/logistics-packaging/nutralive-logistics-packaging-03.jpg",
      "title": "Export Packing & International Freight Dispatch 3",
      "alt": "Export Packing & International Freight Dispatch — Nutralive Co.,Ltd facility view 3"
    }
  ],
  "packaging": [
    {
      "id": "oem-dosage-01",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/oem/oem-tableting.jpg",
      "title": "Compressed Botanical Extract Tablets",
      "alt": "Compressed herbal extract tablets in round and oval supplement formats"
    },
    {
      "id": "oem-dosage-02",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/oem/oem-capsules.jpg",
      "title": "Two-Piece Hard Capsules",
      "alt": "Two-piece vegetarian hard capsules filled with botanical extract powders"
    },
    {
      "id": "oem-dosage-03",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/oem/oem-gallery-1.jpg",
      "title": "Botanical Tablets, Capsules & Powder Blends",
      "alt": "Assorted herbal supplement tablets and hard capsules alongside fine botanical powder"
    },
    {
      "id": "oem-dosage-04",
      "url": "https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/oem/oem-gallery-2.jpg",
      "title": "OEM Finished Dosage Form Options",
      "alt": "Custom-formulated nutraceutical tablets and two-piece hard capsules for OEM supply"
    }
  ]
}
