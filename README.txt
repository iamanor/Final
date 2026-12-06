First I made 2 map html files: choropleth.html and dot-density.html.

Moved maps from choropleth.html and dot-density.html to a single index.html
Used chatgpt to find out why my maps were not working. ChatGPT told me that they both used the same map variable and recommended I put them into a function to keep the variables separate.
I used chatgpt to ask about formatting with bootstrap and what css class to use for tables and headings.

Choropleth: raw reported unit totals by community area, not a normalized housing rate. One missing unit count is excluded from the totals. Gray means no reported units in the dataset, not necessarily no affordable housing.
Dot map: one dot per housing record, at its recorded coordinates. Overlapping points may hide some records. Optional standard markers are available on both maps.
Data: Affordable__Housing_Final_Project.csv - QGIS exported JavaScript data.js

Basemap: Esri World Light Gray Canvas, as used in the previous labs.
