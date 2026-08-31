export type NailImage = { id: number; title: string; category: string; image: string; description: string };

const imageKitBase = 'https://ik.imagekit.io/gjjegcd4hg/Crystle_cuticles';
const imageKitFiles = [
    '6c327132-0f5e-4147-97b2-ce0e76c6a26e.jpg',
    '47731098-41ec-4bff-a6b1-cb5d36fb077c.jpg',
    'afd20444-5305-4edb-b316-6b58bf732acc.jpg',
    'f733c7ce-008e-4c97-b8d5-ced58301b0b2.png',
    '643a0f93-b271-419c-a17d-53a775249b2d.png',
    'fc2124a4-ae18-4301-b2ff-171efb785a30.png',
    'd1e7f11e-5eb5-4a82-9aeb-14eb760dc4ab.png',
    '39b6e900-8754-46ea-83e2-0ff8a4f29652.png',
    '5957d3f4-0246-4490-9d28-a7f22458a03b.png',
    '01466a35-d6c5-4f70-b497-8e9aa7f24a78.png',
    '7b87d0f6-c271-463a-995a-7a1a5db24e2a.png',
    '3a541bf2-c6ef-474a-a860-d37a98fde46c.png',
    'a7288436-aee4-4769-895c-56e701102558.png',
    'dbb06b5c-ca27-47e8-82ca-f6674dbfabce.png',
    'c83bc22c-585f-4a87-abcd-3bb72c711e63.png',
    '74a94a4f-6e62-4e47-9978-db7a9741b4bf.png',
    '0de0db76-132a-4fe0-9ebe-178a5476985f.jpg',
    'd095917e-6e8b-4680-ae73-9f2269ae3fb6.jpg',
    'e6a0e678-964a-42be-8cf8-8c7711b1cc3b.jpg',
] as const;

const imageStyles = [
    ['Burgundy Gold French', 'French', 'Almond French tips in deep burgundy, finished with free-form gold foil.'],
    ['Sculpted Rose Gold', '3D Art', 'Rose-gold chrome, raised floral details and fluid metallic outlines.'],
    ['Pink Marble Hearts', 'Artistic', 'Playful pink marble, translucent petals, shimmer and a tiny heart accent.'],
    ['Nautical Red Pedi', 'Pedicure', 'Glossy red and crisp white tips with silver stripes and starfish accents.'],
    ['Burgundy Foil French', 'French', 'A sheer nude base with wine-red almond tips and molten gold foil.'],
    ['Pink Daisy Pedi', 'Pedicure', 'Pearlescent pink toes with delicate white daisy details.'],
    ['Ruby Blossom', 'Floral', 'High-gloss ruby nails paired with nude floral accent art.'],
    ['Monochrome Bow', 'Artistic', 'Graphic black-and-white nails with polka dots and hand-painted bows.'],
    ['Pink Marble Crush', 'Artistic', 'A close-up mix of pink marble, shimmer, petals and glossy heart art.'],
    ['Love Letter Red', 'Artistic', 'Bold red almonds with scattered hearts, fine speckles and a sweeping accent tip.'],
    ['Molten Gold Tips', 'French', 'Close-up burgundy French tips edged with luminous, irregular gold foil.'],
    ['Ruby Ribbon', 'Artistic', 'Classic glossy red balanced with nude tips and delicate ribbon accents.'],
    ['Candy Bloom', 'Floral', 'Bubblegum pink with white mini flowers and playful purple glitter.'],
    ['Polka Bow Detail', 'Artistic', 'A close-up monochrome manicure with glossy black, dots and bow accents.'],
    ['Lavender Daisy Glow', 'Floral', 'Soft lavender shimmer on almond nails with petite dimensional daisies.'],
    ['Pink Petal Marble', 'Artistic', 'Short natural nails with layered pink petals, marble swirls and sparkle.'],
    ['Bridal Gold Filigree', 'Bridal', 'Sheer nude bridal almonds framed with gold curves, pearls and fine filigree.'],
    ['Bridal Golden Roses', 'Bridal', 'Elegant nude almond nails adorned with sculpted gold roses and leaves.'],
    ['Bridal Ruby Glam', 'Bridal', 'Deep ruby bridal nails with glitter fades, pearls, gems and gold foil.'],
] as const;

export const nailArtImages: NailImage[] = imageKitFiles.map((file, index) => ({
    id: index + 1,
    title: imageStyles[index][0],
    category: imageStyles[index][1],
    image: `${imageKitBase}/${file}`,
    description: imageStyles[index][2],
}));

// Keep the existing hero/thumbnail image, served from the shared ImageKit folder.
export const heroImage = `${imageKitBase}/pearl-veil.jpg`;
export const beforeImage = `${imageKitBase}/beffa28c-ca6f-4f92-b3bd-96e50f0e0a5a.png`;
export const afterImage = `${imageKitBase}/ffd8d3b1-b53d-41b5-b8a3-336d510b3e46.png`;
