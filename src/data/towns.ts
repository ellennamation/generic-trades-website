/** Service area. Distances are approximate drives from central Lincoln. */
export const towns = {
  lincoln: { name: 'Lincoln', county: 'Lancaster County', miles: 0, note: 'Our home base. We work in every part of the city, from Havelock and University Place to the Near South, College View and the new streets south of Yankee Hill Road.' },
  waverly: { name: 'Waverly', county: 'Lancaster County', miles: 12, note: 'A quick run up Highway 6. We are in Waverly most weeks, so small jobs are easy to fit in.' },
  hickman: { name: 'Hickman', county: 'Lancaster County', miles: 16, note: 'South of Lincoln near Wagon Train Lake, with a mix of older homes in town and plenty of newer builds.' },
  eagle: { name: 'Eagle', county: 'Cass County', miles: 17, note: 'Straight east on O Street. We cover the town, the lake lots and the acreages around it.' },
  milford: { name: 'Milford', county: 'Seward County', miles: 21, note: 'Out west along the Big Blue River. We group Milford and Seward visits to keep travel down.' },
  crete: { name: 'Crete', county: 'Saline County', miles: 26, note: 'Home of Doane University and some of the best older houses in the area.' },
  seward: { name: 'Seward', county: 'Seward County', miles: 27, note: 'Known for its Fourth of July celebration and a courthouse square lined with historic buildings.' },
  ashland: { name: 'Ashland', county: 'Saunders County', miles: 28, note: 'Between Lincoln and Omaha near the Platte River, with a brick downtown and homes on wooded lots.' },
} as const;
export type TownId = keyof typeof towns;
export const townIds = Object.keys(towns) as TownId[];
