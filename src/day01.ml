module IntMap = Map.Make(struct type t = int let compare = compare end);;

let rec read_input acc = 
    try
        let ic = input_line stdin in
        let n = int_of_string ( ic ) in
        read_input (n :: acc);
    with End_of_file -> List.rev(acc);;

let occurences acc c = 
    if acc |> IntMap.mem c then acc |> IntMap.update c (Option.map (fun n -> n+1)) else acc |> IntMap.add c 1;;

let sort_occurences data =
    let map = List.fold_left (occurences) IntMap.empty data in
    let list = map |> IntMap.to_list in
    let sorted_list = List.map fst (List.sort (fun a b -> compare (snd a) (snd b)) list) in
    sorted_list;;

let mul_top_three list = List.fold_left ( * ) 1 (List.take 3 list)

let part1 data = mul_top_three (List.rev data)
let part2 data = mul_top_three data

let () =
    let data = read_input [] in
    let sorted_list = sort_occurences data in
    let p1 = part1 sorted_list in
    let p2 = part2 sorted_list in
    Printf.printf "%d\n%d\n" p1 p2;
