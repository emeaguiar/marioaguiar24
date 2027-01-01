/**
 * External dependencies
 */
import fs from 'fs';
import path from 'path';

/**
 * Next dependencies
 */
import type { NextApiRequest, NextApiResponse } from 'next';
import { ImageResponse } from 'next/og';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

let cachedAssets: {
  longCangRegular: Buffer;
  ralewayBlack: Buffer;
  avatarSrc: string;
} | null = null;

function getOgAssets() {
  if (!cachedAssets) {
    const longCangRegular = fs.readFileSync(
      path.join(PUBLIC_DIR, 'fonts/LongCang-Regular.ttf')
    );
    const ralewayBlack = fs.readFileSync(
      path.join(PUBLIC_DIR, 'fonts/Raleway-Black.ttf')
    );
    const avatarBase64 = fs
      .readFileSync(path.join(PUBLIC_DIR, 'mariobw-og.jpg'))
      .toString('base64');

    cachedAssets = {
      longCangRegular,
      ralewayBlack,
      avatarSrc: `data:image/jpeg;base64,${avatarBase64}`,
    };
  }

  return cachedAssets;
}

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const titleParam = req.query.title;
  const title = Array.isArray(titleParam) ? titleParam[0] : titleParam;
  const { longCangRegular, ralewayBlack, avatarSrc } = getOgAssets();

  const image = new ImageResponse(
    (
      <div
        style={{
          backgroundColor: 'rgb(24 24 27/1)',
          display: 'flex',
          gap: 16,
          fontFamily: 'Raleway, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 36,
            alignItems: 'center',
            justifyContent: 'center',
            width: 800,
            height: 630,
            color: 'white',
            padding: 16,
            textAlign: 'center',
          }}
        >
          <h1
            style={{
              fontWeight: 600,
            }}
          >
            {title ? (
              <span
                style={{
                  textTransform: 'uppercase',
                }}
              >
                {title}
              </span>
            ) : (
              <span
                style={{
                  fontFamily: 'Long Cang, cursive',
                  fontSize: '8rem',
                }}
              >
                Mario Aguiar.
              </span>
            )}
          </h1>

          <p>
            {title ? (
              <span
                style={{
                  fontFamily: 'Long Cang, cursive',
                  fontSize: '5rem',
                }}
              >
                Mario Aguiar.
              </span>
            ) : (
              <>FRONT-END DEVELOPER</>
            )}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={400} height={400} src={avatarSrc} alt='Mario Aguiar' />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { data: longCangRegular, name: 'Long Cang', weight: 400 },
        { data: ralewayBlack, name: 'Raleway', weight: 900 },
      ],
    }
  );

  const buffer = Buffer.from(await image.arrayBuffer());

  res.setHeader('Content-Type', 'image/png');
  res.setHeader(
    'Cache-Control',
    'public, max-age=86400, s-maxage=31536000, immutable'
  );
  res.status(200).send(buffer);
}

export default handler;
