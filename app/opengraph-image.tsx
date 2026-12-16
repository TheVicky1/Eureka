import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const alt = 'Eureka — Upload your notes. Get a live class.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const banner = await readFile(path.join(process.cwd(), 'public/brand/eureka-banner.png'));
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0D1117',
        color: '#F7F5EF',
        borderBottom: '16px solid #3155E7',
      }}
    >
      <img
        src={`data:image/png;base64,${banner.toString('base64')}`}
        width={840}
        height={280}
        alt=""
      />
      <div style={{ fontSize: 44, marginTop: 8 }}>Upload your notes. Get a live class.</div>
      <div style={{ fontSize: 25, color: '#BBC6FA', marginTop: 28 }}>
        AI teachers · Interactive lessons · Learn by doing
      </div>
    </div>,
    size,
  );
}
