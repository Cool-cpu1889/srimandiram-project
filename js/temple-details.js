// js/temple-detail.js
document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get('temple');

  console.log('Fetching temple with slug:', slug);

  if (!slug) {
    window.location.href = 'index.html';
    return;
  }

  try {
    const client = window.sbClient || window.supabase;
    
    // Query Supabase table
    const { data: temple, error } = await client
      .from('temples')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !temple) {
      console.error('Supabase query error:', error);
      document.getElementById('temple-name').textContent = 'Temple details not found';
      return;
    }

    console.log('Temple data loaded:', temple);

    // 1. Page Title & Heading
    document.title = `${temple.name} | SriMandiram`;
    document.getElementById('temple-name').textContent = temple.name;
    document.getElementById('temple-location').textContent = temple.location;

    // 2. Banner Image
    const imgElement = document.getElementById('temple-image');
    if (imgElement && temple.image_url) {
      imgElement.src = temple.image_url;
      imgElement.alt = temple.name;
    }

    // 3. 5 Stats / Feature Cards
    document.getElementById('temple-timings').innerHTML = temple.timings || '6:00 AM – 9:00 PM';
    document.getElementById('temple-aarti').innerHTML = temple.aarti_timings || 'Daily Morning & Evening Aarti';
    document.getElementById('temple-festivals').innerHTML = temple.festivals_list || 'Special festivals year-round';

    // 4. Information Panels
    document.getElementById('temple-about').textContent = temple.about_text || 'Sacred pilgrimage site.';
    document.getElementById('temple-address').innerHTML = `${temple.name}, ${temple.location}`;

  } catch (err) {
    console.error('Unexpected error loading temple details:', err);
  }
});