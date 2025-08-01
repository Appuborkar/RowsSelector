import 'primeicons/primeicons.css';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { OverlayPanel } from 'primereact/overlaypanel';
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import { useEffect, useRef, useState } from 'react';

interface Product {
  id?: number;
  title?: string;
  place_of_origin?: string;
  artist_display?: string;
  inscriptions?: string;
  date_start?: number;
  date_end?: number;
}

export default function RowSelectionPaginator() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [rowCount, setRowCount] = useState<number>(0);
  const overlayRef = useRef<OverlayPanel>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.artic.edu/api/v1/artworks?limit=100')
      .then((res) => res.json())
      .then((data) => {
        const results: Product[] = data.data.map((item: any, index: number) => ({
          
          title: item.title,
          place_of_origin: item.place_of_origin,
          artist_display: item.artist_display,
          inscriptions: item.inscriptions,
          date_start: item.date_start,
          date_end: item.date_end,
          id: index + 1
        }));
        setProducts(results);
        setLoading(false);
      });
  }, []);

  const handleSelectRows = () => {
    const selected = products.slice(0, rowCount);
    setSelectedProducts(selected);
    overlayRef.current?.hide();
  };

  const titleHeaderTemplate = () => {
    return (
      <div className="custom-title-header">
        <span>Title</span>
        <i
          className="pi pi-chevron-down custom-chevron-icon"
          onClick={(e) => overlayRef.current?.toggle(e)}
        />
      </div>
    );
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card custom-container">
      <OverlayPanel ref={overlayRef}>
        <div className="input-box">
          <input
            type="number"
            value={rowCount}
            onChange={(e) => setRowCount(Number(e.target.value))}
            min={0}
            max={products.length}
            className="custom-input"
            placeholder="Select rows..."
          />
          <button className="submit-btn" onClick={handleSelectRows}>
            Submit
          </button>
        </div>
      </OverlayPanel>

      <DataTable
        value={products}
        selection={selectedProducts}
        onSelectionChange={(e: { value: Product[] }) => setSelectedProducts(e.value)}
        dataKey="id"
        paginator
        rows={12}
        className="p-datatable-custom"
        selectionMode="multiple"
      >
        <Column
          selectionMode="multiple"
          headerStyle={{ width: '3rem' }}
          bodyClassName="hide-checkbox-icon"
        />
        <Column field="title" header={titleHeaderTemplate()} />
        <Column field="place_of_origin" header="Place Of Origin" />
        <Column field="artist_display" header="Artist Display" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Date Of Origin" />
        <Column field="date_end" header="Date End" />
      </DataTable>
    </div>
  );
}
