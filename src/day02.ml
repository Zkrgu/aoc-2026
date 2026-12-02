module IntMap = Map.Make(struct type t = int let compare = compare end);;

let read_input = input_line stdin |> String.to_seq |> List.of_seq

let reduce_pos positions =
    let distances = List.map2 (fun a b -> ((a - b - 1) mod 6 + 6) mod 6 + 1) (List.tl positions) (List.take (List.length positions - 1) positions) in
    List.fold_left ( + ) 0 distances

let part1 data =
    let positions = data |> List.map (String.index_from "roygbv" 0) in
    reduce_pos positions

let part2 data =
    let positions = data |> List.map (String.index_from "rvbgyo" 0) |> List.sort compare |> List.rev in
    reduce_pos positions

let () =
    let data = ('r' :: read_input) in
    let p1 = part1 data in
    let p2 = part2 data in
    Printf.printf "%d\n%d\n" p1 p2;
