import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars, frequencies, shiftCipher } from "@/utils";

interface Room {
  name: string;
  sectorId: number;
  checksum: string;
}

const roomRegex = /^([a-z-]+)-(\d+)\[([a-z]+)\]$/;

function parseRoom(line: string): Room {
  const match = line.match(roomRegex);
  if (!match) {
    throw new Error(`Invalid room line: ${line}`);
  }
  return {
    name: match[1],
    sectorId: Number.parseInt(match[2], 10),
    checksum: match[3],
  };
}

const isRealRoom = (room: Room): boolean => {
  const { name, checksum, sectorId } = room;
  const letterFrequencies = frequencies(chars(name.replaceAll("-", "")));
  const nameLetterSet = new Set(letterFrequencies.keys());

  for (const letter of chars(checksum)) {
    if (!nameLetterSet.has(letter)) {
      return false;
    }
  }
  const sortedFrequencies = [...letterFrequencies.entries()].sort((a, b) => {
    if (a[1] === b[1]) {
      return a[0].localeCompare(b[0]);
    }
    return b[1] - a[1];
  });

  const top5Letters = sortedFrequencies.slice(0, 5).map(([letter]) => letter);
  return top5Letters.join("") === checksum;
};

function decryptRoom(room: Room): Room {
  const { name, sectorId: shift } = room;
  const decryptedName: string[] = [];
  for (const letter of name) {
    if (letter === "-") {
      decryptedName.push(" ");
      continue;
    }
    decryptedName.push(shiftCipher(letter, shift));
  }
  return { ...room, name: decryptedName.join("") };
}

function p1(input: string): number | string {
  const rooms = lines(input).map(parseRoom);
  return rooms.filter(isRealRoom).reduce((sum, room) => sum + room.sectorId, 0);
}

function p2(input: string): number | string {
  const rooms = lines(input).map(parseRoom);
  const realRooms = rooms.filter(isRealRoom);
  const decryptedRooms = realRooms.map(decryptRoom);

  return decryptedRooms.find((r) => r.name.includes("north"))?.sectorId ?? 0;
}

export default defineSolution({ p1, p2 });
