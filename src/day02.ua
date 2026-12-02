Parse = indexin "roygbv" join "r" reverse drop 1 reverse &rs infinity 0
P,1 = /++*6byequal0 stencil(mod6-)
P,2 = P,1 join dip reverse fork take drop first sort by indexin drop 1 range 6 sort
fork P,2 P,1 Parse
